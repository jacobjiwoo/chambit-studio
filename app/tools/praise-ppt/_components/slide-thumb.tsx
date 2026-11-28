import { cn } from "@/app/_lib/utils";

import type { Background } from "../_lib/background";
import type { Slide } from "../_lib/song";
import { backgroundStyle } from "./background-style";

/**
 * 슬라이드 한 장의 썸네일 — 적용 배경 위에 이미지와 번호. 뺀 장은 흐리다. 곡 카드와 슬라이드
 * 편집 서랍이 함께 쓴다. 너비는 기본 `w-40`이고 `className`으로 바꾼다.
 */
export function SlideThumb({
  slide,
  background,
  excluded,
  className,
}: {
  slide: Slide;
  background: Background;
  excluded: boolean;
  className?: string;
}) {
  const number = slide.index + 1;
  return (
    // 서랍에서는 button 안에 들어가니 phrasing content(span)로 짓는다. 배경은 PPT 내용의 색이라
    // 토큰이 아니다
    <span
      className={cn(
        "relative inline-block aspect-video w-40 overflow-hidden rounded-md ring-1 ring-border",
        excluded && "opacity-30",
        className,
      )}
      style={backgroundStyle(background)}
    >
      {/* 정적 배포라 next/image 최적화를 쓰지 않는다. 이미지는 R2 URL이거나 data URL이다 */}
      {/* R2 응답은 1년 캐시에 Vary: Origin이 없다. CORS 없이 받으면 그 응답이 캐시에 남아
          PPT 만들기의 fetch가 CORS로 실패하니, 썸네일도 CORS 요청으로 받는다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={slide.image}
        crossOrigin="anonymous"
        alt={`${number}번 슬라이드`}
        loading="lazy"
        className="size-full object-contain"
      />
      <span className="absolute bottom-1 left-1 rounded-sm bg-background/80 px-1 text-[0.7rem] leading-4 text-foreground tabular-nums">
        {number}
      </span>
    </span>
  );
}
