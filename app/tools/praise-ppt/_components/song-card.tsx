import type { MouseEvent } from "react";
import { PaletteIcon, PencilIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";

import { backgroundName, type Background } from "../_lib/background";
import { countUsedSlides } from "../_lib/plan";
import { appliedBackground, type SetlistEntry } from "../_lib/setlist";
import type { Song } from "../_lib/song";
import { backgroundStyle } from "./background-style";
import { SlideThumb } from "./slide-thumb";

type SongCardProps = {
  order: number;
  song: Song;
  entry: SetlistEntry;
  commonBackground: Background;
  onOpenSlideEditor: () => void;
  onOpenSongBackground: () => void;
};

/** 셋리스트 상세의 곡 카드. 썸네일 줄 밖을 누르면 슬라이드 편집이 열린다. */
export function SongCard({
  order,
  song,
  entry,
  commonBackground,
  onOpenSlideEditor,
  onOpenSongBackground,
}: SongCardProps) {
  const total = song.slides.length;
  const used = countUsedSlides(song, entry);
  const excludedCount = total - used;
  const background = appliedBackground(entry, commonBackground);
  const hasSongBackground = entry.background !== undefined;

  // 썸네일 줄과 버튼은 카드 클릭으로 치지 않는다
  const openFromCard = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest("[data-thumbs], button")) return;
    onOpenSlideEditor();
  };

  return (
    // 카드 클릭은 "슬라이드 편집" 버튼과 같은 일을 하는 지름길이다. 키보드는 그 버튼을 쓴다
    <article
      onClick={openFromCard}
      className="cursor-pointer space-y-3 rounded-xl border border-border bg-card p-4 text-card-foreground transition-colors hover:border-ring"
    >
      <header className="flex flex-wrap items-start gap-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground tabular-nums">
          {order + 1}
        </span>
        <div className="min-w-0 flex-1 basis-48">
          <h3 className="font-medium break-keep">{song.title}</h3>
          <p className="text-sm text-muted-foreground">
            {used}장 사용 · {excludedCount > 0 ? `${excludedCount}장 제외` : "전체"} · {total}장 중
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={hasSongBackground ? "secondary" : "outline"}
            size="sm"
            onClick={onOpenSongBackground}
            title={hasSongBackground ? `곡별 배경: ${backgroundName(background)}` : "곡별 배경 지정"}
          >
            {hasSongBackground ? (
              <span
                aria-hidden
                className="inline-block size-3.5 rounded-sm ring-1 ring-border"
                // 곡별 배경은 PPT 내용의 색이라 토큰이 아니다
                style={backgroundStyle(background)}
              />
            ) : (
              <PaletteIcon aria-hidden />
            )}
            {hasSongBackground ? `곡별 배경: ${backgroundName(background)}` : "곡별 배경"}
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={onOpenSlideEditor}>
            <PencilIcon aria-hidden />
            슬라이드 편집
          </Button>
        </div>
      </header>
      <ol data-thumbs="" className="flex cursor-default gap-2 overflow-x-auto pb-1">
        {song.slides.map((slide) => (
          <li key={slide.index} className="shrink-0">
            <SlideThumb
              slide={slide}
              background={background}
              excluded={entry.excluded.has(slide.index)}
            />
          </li>
        ))}
      </ol>
    </article>
  );
}
