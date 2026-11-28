"use client";

import { SearchIcon, XIcon, type LucideIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";

import type { Guidance, Tone } from "../_lib/guidance";
import { TitleBar } from "./header";

/**
 * 톤이 **어떻게 보이는지**. 무엇이 어느 톤인지는 여기서 정하지 않는다(`guidance.ts`).
 *
 * 빨강은 고쳐야 할 일이라 아이콘부터 테두리까지 물들이고, 노랑은 확인할 일이라 한 톤 낮다.
 * 잘 돌아가는 날의 결과 화면은 아예 색이 없다(`result.tsx`) — 셋이 색으로 갈린다.
 * 톤 이름은 도메인 말 그대로 두고, 화면 색은 토큰에서 온다(`red → destructive`,
 * `amber → warning`).
 */
const TONE: Record<
  Tone,
  { icon: LucideIcon } & Record<"badge" | "title" | "card" | "next", string>
> = {
  red: {
    icon: XIcon,
    badge: "bg-destructive/10 text-destructive",
    title: "text-destructive",
    card: "border-destructive/30",
    next: "border-destructive/30 bg-destructive/5 text-destructive",
  },
  amber: {
    icon: SearchIcon,
    badge: "bg-warning/10 text-warning",
    title: "text-warning",
    card: "border-warning/30",
    next: "border-warning/30 bg-warning/5 text-warning",
  },
};

/**
 * 잘 안 되는 날의 화면 — 거부와 빈 결과.
 *
 * **문구도 톤도 고르지 않는다.** 둘 다 `guidance.ts`가 파서·규칙 층의 출력에서 유도해
 * 넘겨준다(그 이유는 그쪽에 적혀 있다).
 *
 * 어느 화면에서든 **다음 행동**을 주고 막힌 채로 끝내지 않는다. 다음 행동이 따로 선 상자에
 * 앉는 이유는 그것이 담당자가 이 화면에서 유일하게 가져갈 것이기 때문이다 — 설명에 섞으면
 * 읽히지 않는다.
 */
export function Notice({
  guidance,
  file,
  onBack,
}: {
  guidance: Guidance;
  file: string;
  onBack: () => void;
}) {
  const tone = TONE[guidance.tone];
  const Icon = tone.icon;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background">
      <TitleBar />
      <div className="flex flex-1 items-center justify-center overflow-y-auto px-6 py-10">
        <div className={`max-w-lg rounded-2xl border bg-card text-card-foreground ${tone.card} p-8 shadow-sm`}>
          <div
            className={`flex size-11 items-center justify-center rounded-full ${tone.badge}`}
          >
            <Icon className="size-5" aria-hidden />
          </div>

          <h2 className={`mt-5 text-xl font-bold ${tone.title}`}>{guidance.title}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{guidance.body}</p>

          <p className={`mt-5 rounded-xl border px-4 py-3 leading-relaxed ${tone.next}`}>
            <b className="mr-1.5">다음 할 일</b>
            {guidance.next}
          </p>

          {/* 원고 여러 편을 연달아 처리하다 보면 어느 파일이 막힌 건지 헷갈린다 */}
          <p className="mt-5 truncate font-mono text-xs text-muted-foreground">{file}</p>

          {/* 거부든 빈 결과든 여기서 다시 올릴 수 있다 — 새로고침이 필요 없다 */}
          <Button size="lg" onClick={onBack} className="mt-2 h-11 w-full text-base font-bold">
            다른 파일 올리기
          </Button>
        </div>
      </div>
    </div>
  );
}
