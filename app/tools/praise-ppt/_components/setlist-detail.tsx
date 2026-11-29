import type { ReactNode } from "react";
import { Trash2Icon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";

import type { Background } from "../_lib/background";
import type { Setlist } from "../_lib/setlist";
import type { FindSong } from "../_lib/song";
import { SongCard } from "./song-card";

/**
 * 셋리스트 상세(08). 곡마다 곡 카드(`song-card.tsx`)를 그리고, 비었으면 3단계 시작 안내를 보인다.
 */
export type SetlistDetailProps = {
  setlist: Setlist;
  findSong: FindSong;
  commonBackground: Background;
  /** 생성 계획 길이 — "총 N장의 슬라이드가 PPT로 만들어집니다" */
  slideTotal: number;
  /** 공통 배경 막대(09). 루트가 만들어 넘기고 상세는 자리에 그리기만 한다 */
  commonBackgroundBar: ReactNode;
  onClearAll: () => void;
  onOpenSlideEditor: (songId: number) => void;
  /** 곡 카드의 곡별 배경 버튼. 배경 서랍(09)을 그 곡 범위로 연다 */
  onOpenSongBackground: (songId: number) => void;
};

export function SetlistDetail({
  setlist,
  findSong,
  commonBackground,
  slideTotal,
  commonBackgroundBar,
  onClearAll,
  onOpenSlideEditor,
  onOpenSongBackground,
}: SetlistDetailProps) {
  const songCount = setlist.length;

  return (
    <section className="space-y-4">
      {commonBackgroundBar}
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-semibold">
            이번 예배 찬양{songCount > 0 && ` · ${songCount}곡`}
          </h2>
          <p className="text-sm text-muted-foreground">
            {songCount > 0
              ? `총 ${slideTotal}장의 슬라이드가 PPT로 만들어집니다`
              : "찬양을 검색해 셋리스트에 추가하세요"}
          </p>
        </div>
        {songCount > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={onClearAll}>
            <Trash2Icon aria-hidden />
            전체 비우기
          </Button>
        )}
      </header>

      {songCount === 0 ? (
        <SetlistEmpty />
      ) : (
        <div className="space-y-3">
          {setlist.map((entry, order) => {
            const song = findSong(entry.songId);
            if (!song) return null;
            return (
              <SongCard
                key={entry.songId}
                order={order}
                song={song}
                entry={entry}
                commonBackground={commonBackground}
                onOpenSlideEditor={() => onOpenSlideEditor(entry.songId)}
                onOpenSongBackground={() => onOpenSongBackground(entry.songId)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

const START_STEPS = [
  { title: "찬양 검색하기", description: "제목으로 찾거나 곡 목록을 둘러봐요" },
  { title: "예배 순서대로 담기", description: "곡을 누르면 셋리스트에 순서대로 담겨요" },
  { title: "PPT 만들기", description: "배경을 고르고 만들기 버튼을 누르면 pptx 파일로 받아요" },
];

/** 셋리스트가 비었을 때의 3단계 시작 안내. */
function SetlistEmpty() {
  return (
    <div className="rounded-xl border border-dashed border-border p-6">
      <h3 className="font-medium">이번 주 예배, 이렇게 준비해요</h3>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {START_STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium tabular-nums"
            >
              {i + 1}
            </span>
            <div>
              <strong className="text-sm font-medium">{step.title}</strong>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
