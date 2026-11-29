import { useRef, type ChangeEvent } from "react";
import { ImageUpIcon, RotateCcwIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/app/_components/ui/sheet";
import { cn } from "@/app/_lib/utils";

import { backgroundName, COLOR_PRESETS, isColor, type Background } from "../_lib/background";
import { backgroundStyle } from "./background-style";
import { ClosableSheetContent } from "./closable";

/**
 * 서랍이 어느 범위로 열렸나. 곡 범위면 곡 제목, 곡별 배경 유무, "글로벌로 되돌리기"(곡별 배경
 * 지우기)가 있다.
 */
export type BackgroundTarget =
  | { scope: "common" }
  | { scope: "song"; title: string; hasSongBackground: boolean; onResetToCommon: () => void };

/**
 * 배경 서랍(09). 루트는 닫은 뒤에도 마지막 범위로 남겨 두어 닫히는 동안 내용이 비지 않게 한다.
 * 콜백은 열린 범위에 묶여 있다.
 */
export type BackgroundDrawerProps = {
  open: boolean;
  target: BackgroundTarget;
  /** 그 범위에 지금 적용된 배경. 곡 범위에서 곡별 배경이 없으면 공통 배경이다 */
  background: Background;
  /** 프리셋이나 이미지를 고르면 바로 부른다. 곡 범위면 곡별 배경을 정한다 */
  onChange: (background: Background) => void;
  /** 완료, Esc, 바깥 클릭 */
  onClose: () => void;
};

export function BackgroundDrawer({ open, target, background, onChange, onClose }: BackgroundDrawerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const isSong = target.scope === "song";
  const title = isSong ? `${target.title} 배경` : "배경 선택";
  // 곡별 배경이 없는 곡에서 `background`는 공통 배경이다. 그것을 선택으로 보이면 이 곡에 무언가
  // 정해진 것처럼 읽히니, 그때는 아무것도 선택 표시하지 않는다
  const showSelection = !isSong || target.hasSongBackground;

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const file = input.files?.[0];
    // 같은 파일을 다시 골라도 change가 나도록 비운다
    input.value = "";
    if (!file) return;
    try {
      const data = await readAsDataUrl(file);
      onChange({ type: "image", data });
    } catch {
      // 읽기에 실패하면 아무것도 바꾸지 않는다
    }
  }

  return (
    // 닫으면 Base UI가 닫힘 움직임을 낸 뒤 초점을 연 단추로 돌려준다
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <ClosableSheetContent side="right" className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            {!isSong
              ? "전체 슬라이드에 적용됩니다"
              : target.hasSongBackground
                ? "이 곡에만 적용됩니다"
                : "현재 글로벌 배경 사용 중 — 색을 선택하면 이 곡에만 적용됩니다"}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          <section className="space-y-2">
            <h3 className="font-medium">색상</h3>
            <div className="grid grid-cols-4 gap-2">
              {COLOR_PRESETS.map((preset) => {
                const selected = showSelection && isColor(background, preset.value);
                return (
                  <button
                    key={preset.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChange({ type: "color", value: preset.value })}
                    className={cn(
                      "flex aspect-video items-end justify-start rounded-md p-1 ring-1 ring-border outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                    )}
                    // 프리셋 색은 PPT 배경이라 토큰이 아니다
                    style={backgroundStyle({ type: "color", value: preset.value })}
                  >
                    <span className="rounded-sm bg-background/80 px-1 text-xs text-foreground">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="font-medium">이미지 업로드</h3>
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} hidden />
            <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
              <ImageUpIcon aria-hidden />
              이미지 파일 고르기
            </Button>
          </section>

          {showSelection && background.type === "image" && (
            <section className="space-y-2">
              <h3 className="font-medium">현재 업로드 이미지</h3>
              <div
                className="aspect-video w-40 rounded-md ring-2 ring-primary ring-offset-2 ring-offset-background"
                style={backgroundStyle(background)}
              />
            </section>
          )}
        </div>

        <SheetFooter className="flex-row items-center justify-between gap-2 border-t border-border">
          <span className="text-muted-foreground">
            {showSelection ? `선택: ${backgroundName(background)}` : "적용된 곡별 배경 없음"}
          </span>
          <div className="flex gap-2">
            {isSong && target.hasSongBackground && (
              <Button type="button" variant="outline" onClick={target.onResetToCommon}>
                <RotateCcwIcon aria-hidden />
                글로벌로 되돌리기
              </Button>
            )}
            <Button type="button" onClick={onClose}>
              완료
            </Button>
          </div>
        </SheetFooter>
      </ClosableSheetContent>
    </Sheet>
  );
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("FileReader 결과가 문자열이 아니다"));
    };
    reader.onerror = () => reject(reader.error ?? new Error("파일 읽기 실패"));
    reader.readAsDataURL(file);
  });
}
