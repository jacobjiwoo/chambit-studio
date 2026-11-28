"use client";

import { Button } from "@/app/_components/ui/button";

import { DEVICE_FIGURE_IDS, OPEN_DEVICE_FIGURE } from "../_lib/device-figure-ids";

/**
 * "생김새 보기" 버튼. 그 장비의 생김새 그림이 있을 때만 나온다. 같은 페이지의 `DeviceFigureHost`가
 * 이벤트를 받아 dialog를 연다.
 *
 * 보통은 사이트의 `Button`이다. `className`을 주면 그 class만 쓴 버튼이 된다. 신호 흐름도처럼
 * 자기 시각 언어를 지키는 곳이 쓴다(ADR 0001).
 */
export function DeviceFigureButton({ id, className }: { id: string; className?: string }) {
  if (!DEVICE_FIGURE_IDS.includes(id)) return null;
  const open = () => window.dispatchEvent(new CustomEvent(OPEN_DEVICE_FIGURE, { detail: id }));
  if (className) {
    return (
      <button type="button" className={className} onClick={open}>
        생김새 보기
      </button>
    );
  }
  return (
    <Button type="button" variant="outline" size="xs" className="mt-1 flex w-fit" onClick={open}>
      생김새 보기
    </Button>
  );
}
