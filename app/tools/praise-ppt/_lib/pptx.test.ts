/**
 * `.pptx` 쓰기 — 생성 계획이 들어가고 `.pptx` Blob이 나온다.
 *
 * 화면을 바꿔도 받는 `.pptx`가 그대로인지 지키는 테스트다. 기댓값은 spec의 산출물 규칙에서
 * 온다: 16:9(10 × 5.625 inch = 9144000 × 5143500 EMU), 계획 순서대로 한 장씩, 슬라이드
 * 이미지를 (0, 0)부터 가득, 배경은 장마다 그 장의 배경. 이미지는 data URL로 넣어 네트워크를 타지
 * 않는다.
 */
import { strFromU8, unzipSync } from "fflate";
import { describe, expect, it } from "vitest";

import type { PlannedSlide } from "./plan";
import { pptxFileName, writePptx } from "./pptx";

/** 내용으로 서로 구별되는 가짜 PNG 바이트. 쓰기는 이미지를 디코딩하지 않는다 */
function png(mark: number): Uint8Array {
  return new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, mark]);
}

function dataUrl(bytes: Uint8Array): string {
  return `data:image/png;base64,${Buffer.from(bytes).toString("base64")}`;
}

async function unzip(blob: Blob) {
  return unzipSync(new Uint8Array(await blob.arrayBuffer()));
}

/** `ppt/slides/slideN.xml`이 가리키는 이미지 파일들의 바이트. 관계 파일을 따라간다 */
function slideImages(files: Record<string, Uint8Array>, n: number): Uint8Array[] {
  const rels = strFromU8(files[`ppt/slides/_rels/slide${n}.xml.rels`]);
  const targets = [...rels.matchAll(/Target="\.\.\/media\/([^"]+)"/g)].map((m) => m[1]);
  return targets.map((name) => files[`ppt/media/${name}`]);
}

describe("writePptx", () => {
  const slides: PlannedSlide[] = [
    { image: dataUrl(png(1)), background: { type: "color", value: "FFFFFF" } },
    { image: dataUrl(png(2)), background: { type: "color", value: "1A1A40" } },
    { image: dataUrl(png(3)), background: { type: "image", data: dataUrl(png(9)) } },
  ];

  it("16:9 와이드(10 × 5.625 inch)로 만든다", async () => {
    const files = await unzip(await writePptx(slides));
    const presentation = strFromU8(files["ppt/presentation.xml"]);
    expect(presentation).toContain('<p:sldSz cx="9144000" cy="5143500"');
  });

  it("계획의 장마다 한 장씩, 그 순서대로 슬라이드 이미지를 가득 놓는다", async () => {
    const files = await unzip(await writePptx(slides));
    const slideNames = Object.keys(files).filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name));
    expect(slideNames).toHaveLength(3);

    for (const n of [1, 2, 3]) {
      const xml = strFromU8(files[`ppt/slides/slide${n}.xml`]);
      expect(xml).toContain('<a:off x="0" y="0"/>');
      expect(xml).toContain('<a:ext cx="9144000" cy="5143500"/>');
      expect(slideImages(files, n)).toContainEqual(png(n));
    }
  });

  it("색 배경은 그 장의 단색 채우기다", async () => {
    const files = await unzip(await writePptx(slides));
    expect(strFromU8(files["ppt/slides/slide1.xml"])).toMatch(
      /<p:bg>[\s\S]*<a:srgbClr val="FFFFFF"[\s\S]*<\/p:bg>/,
    );
    expect(strFromU8(files["ppt/slides/slide2.xml"])).toMatch(
      /<p:bg>[\s\S]*<a:srgbClr val="1A1A40"[\s\S]*<\/p:bg>/,
    );
  });

  it("이미지 배경은 그 장 뒤에 올린 이미지를 깐다", async () => {
    const files = await unzip(await writePptx(slides));
    expect(strFromU8(files["ppt/slides/slide3.xml"])).toMatch(/<p:bg>[\s\S]*<a:blip [\s\S]*<\/p:bg>/);
    expect(slideImages(files, 3)).toContainEqual(png(9));
  });
});

describe("pptxFileName", () => {
  it("만든 날의 로컬 날짜로 `찬양_YYYYMMDD.pptx`다", () => {
    expect(pptxFileName(new Date(2026, 10, 3, 23, 59))).toBe("찬양_20261103.pptx");
  });
});
