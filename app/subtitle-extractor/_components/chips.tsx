"use client";

import { ChevronDownIcon, ChevronUpIcon, TriangleAlertIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/app/_components/ui/button";
import { cn } from "@/app/_lib/utils";

import type { Dropped, UnknownColor } from "../_lib/rules";

/** 펼칠 수 있는 상세 둘. 한 번에 하나만 열린다 */
type Panel = "unknown" | "dropped";

/** 상세 목록의 공통 자 — 띠를 밀어 올리지 않고 제 안에서 스크롤한다 */
const DETAIL = "mt-2 max-h-48 space-y-1.5 overflow-y-auto";

/**
 * 노출 의무 둘을 **칩 한 줄**로 합친다.
 *
 * 띠를 둘로 나누면 「모르는 색」이 있는 날 가로 줄이 셋 쌓인다. 기본 상태에서 읽을 것은
 * **숫자 둘**뿐이고, 눌러야 상세가 열린다. 색은 띠 배경이 아니라 **칩이 진다.**
 * **할 말이 없는 날엔 줄 자체가 없다** — 그래야 칩이 보이는 날 그것이 진짜 신호다.
 *
 * 편집을 막은 대가는 여기서 **노출**로 갚는다. 규칙이 틀린 날 담당자가 알아챌 유일한 통로이며,
 * 특히 모르는 색은 자막 한 장을 소리 없이 삼킬 수 있다 — 그것을 방송 중이 아니라 준비 중에
 * 알아야 한다.
 */
export function Chips({
  dropped,
  unknownColors,
  onReveal,
}: {
  dropped: Dropped[];
  unknownColors: UnknownColor[];
  /** 「원고에서 보기 →」 — 항목이 나온 **문단**으로 데려간다 */
  onReveal: (paragraph: number) => void;
}) {
  const [open, setOpen] = useState<Panel | null>(null);

  if (dropped.length === 0 && unknownColors.length === 0) return null;

  function toggle(which: Panel) {
    setOpen((v) => (v === which ? null : which));
  }

  return (
    <div className="shrink-0 border-b border-border px-6 py-2 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        {unknownColors.length > 0 && (
          <Chip on={open === "unknown"} tone="warning" onClick={() => toggle("unknown")}>
            <TriangleAlertIcon aria-hidden />
            모르는 색 {unknownColors.length}곳
          </Chip>
        )}
        {dropped.length > 0 && (
          <Chip on={open === "dropped"} tone="muted" onClick={() => toggle("dropped")}>
            자막에서 뺀 것 {dropped.length}개
          </Chip>
        )}
        <span className="text-xs text-muted-foreground">
          {open === "unknown"
            ? "빨강도 검정도 아닌 색입니다. 자막으로 쓰지 않았습니다"
            : open === "dropped"
              ? "빨갛지만 검은 글 사이에 섞여 있어 뺐습니다"
              : "눌러서 확인"}
        </span>
      </div>

      {/* 상세는 띠를 밀어 올리지 않는다 — 원고와 자막이 세로로 밀려나면 검수하던 자리를
          잃는다. 항목이 많은 날엔 이 안에서 스크롤한다 */}
      {open === "unknown" && (
        <ul className={DETAIL}>
          {unknownColors.map((u, i) => (
            <li key={i}>
              <button
                onClick={() => onReveal(u.paragraph)}
                className="flex w-full items-center gap-2 rounded-lg bg-warning/5 px-3 py-1.5 text-left ring-1 ring-warning/25 hover:ring-warning"
              >
                {/* 색값과 그 텍스트 둘 다 — 담당자가 목사님께 "이 부분 색이 다릅니다"라고
                    정확히 말할 수 있어야 한다 */}
                <span
                  className="h-4 w-4 shrink-0 rounded ring-1 ring-foreground/20"
                  style={{ background: u.color }}
                />
                <span className="shrink-0 font-mono text-xs text-warning">{u.color}</span>
                {/* 긴 조각은 줄여 담되 통째로는 잃지 않는다 — 원고에서 보기가 본길이고
                    `title`이 그 자리에서 읽는 샛길이다 */}
                <span className="flex-1 truncate text-foreground" title={u.text}>
                  {u.text}
                </span>
                <span className="shrink-0 text-xs text-warning">원고에서 보기 →</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open === "dropped" && (
        <ul className={DETAIL}>
          {dropped.map((d, i) => (
            <li key={i}>
              <button
                onClick={() => onReveal(d.paragraph)}
                className="block w-full rounded-lg bg-muted/50 px-3 py-1.5 text-left ring-1 ring-border hover:ring-primary"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="line-through decoration-muted-foreground/60 decoration-2">
                    {d.fragment}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">원고에서 보기 →</span>
                </span>
                {/* 조각만으로는 왜 빠졌는지 알 수 없다 — 검은 글 사이에 섞여 있었다는 것은
                    문단을 봐야 보인다 */}
                <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{d.context}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * 칩의 톤. 모르는 색은 확인할 일이라 `warning`, 뺀 것은 알려 두기만 하면 되니 `muted`다.
 * `base`는 늘, `on`은 펼쳤을 때 입는다.
 */
const TONE = {
  warning: {
    base: "border-warning/30 bg-warning/10 text-warning hover:bg-warning/20 hover:text-warning aria-expanded:bg-warning/10 aria-expanded:text-warning",
    on: "ring-warning/40",
  },
  muted: {
    base: "bg-muted text-foreground hover:bg-secondary",
    on: "ring-ring",
  },
} as const;

/**
 * 칩 — 눌러서 상세를 펴고 접는 단추. `Badge`가 아니라 `Button`이다. `Badge`는 누를 수 없는
 * 이름표라 펼침 상태(`aria-expanded`)와 초점 표시를 갖추지 않는다.
 */
function Chip({
  on,
  tone,
  onClick,
  children,
}: {
  on: boolean;
  tone: keyof typeof TONE;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const Chevron = on ? ChevronUpIcon : ChevronDownIcon;
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      aria-expanded={on}
      className={cn(
        "h-auto rounded-full px-3 py-1 text-sm",
        TONE[tone].base,
        on && ["ring-2 ring-offset-1", TONE[tone].on],
      )}
    >
      {children}
      <Chevron className="opacity-60" aria-hidden />
    </Button>
  );
}
