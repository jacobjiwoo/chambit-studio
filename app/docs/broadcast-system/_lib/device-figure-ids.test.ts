import { afterEach, describe, expect, it, vi } from "vitest";

import { OPEN_DEVICE_FIGURE, openDeviceFigure } from "./device-figure-ids";

describe("openDeviceFigure", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("생김새 dialog가 듣는 이벤트로 장비 id를 보낸다", () => {
    // 테스트는 node에서 돈다. 브라우저의 window 대신 이벤트만 오가는 EventTarget을 둔다
    vi.stubGlobal("window", new EventTarget());
    const opened: string[] = [];
    window.addEventListener(OPEN_DEVICE_FIGURE, (event) => opened.push((event as CustomEvent<string>).detail));

    openDeviceFigure("영상 스위처");

    expect(opened).toEqual(["영상 스위처"]);
  });
});
