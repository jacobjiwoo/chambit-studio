import { PaletteIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";

import { backgroundName, type Background } from "../_lib/background";
import { backgroundStyle } from "./background-style";

/** 공통 배경 막대(09). 셋리스트 상세 안에 보인다. 이름은 `_lib/background`의 `backgroundName`이다. */
export type CommonBackgroundBarProps = {
  background: Background;
  /** "배경 바꾸기" — 배경 서랍을 공통 범위로 연다 */
  onOpen: () => void;
};

export function CommonBackgroundBar({ background, onOpen }: CommonBackgroundBarProps) {
  return (
    <section className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground">
      <div
        aria-hidden
        className="aspect-video w-16 shrink-0 rounded-md ring-1 ring-border"
        style={backgroundStyle(background)}
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-xs text-muted-foreground">공통 배경</h3>
        <p className="font-medium">{backgroundName(background)}</p>
      </div>
      <Button type="button" variant="outline" onClick={onOpen}>
        <PaletteIcon aria-hidden />
        배경 바꾸기
      </Button>
    </section>
  );
}
