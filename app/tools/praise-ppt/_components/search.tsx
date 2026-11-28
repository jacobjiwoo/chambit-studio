import { useState } from "react";
import { CheckIcon, PlusIcon, SearchIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { cn } from "@/app/_lib/utils";

import { searchSongs } from "../_lib/search";
import type { Catalog } from "./catalog";

/** 검색(05). 검색어 상태와 검색 `_lib`은 05가 이 컴포넌트 아래에 둔다. */
export type SearchProps = {
  /** 곡 목록 불러오기 상태. 성공이면 `songs`가 곡 목록 순서 그대로다 */
  catalog: Catalog;
  /** 결과마다 담김 여부를 보인다 */
  isInSetlist: (songId: number) => boolean;
  /** 결과의 행이나 추가 버튼을 누르면 부른다. 없으면 맨 뒤에 담고, 있으면 뺀다 */
  onToggleSong: (songId: number) => void;
};

export function Search({ catalog, isInSetlist, onToggleSong }: SearchProps) {
  const [query, setQuery] = useState("");
  const songs = catalog.status === "success" ? catalog.songs : [];
  const results = searchSongs(songs, query);
  const trimmed = query.trim();

  return (
    <section className="space-y-3">
      <h2 className="font-semibold">찬양 라이브러리</h2>
      <div className="relative">
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          aria-label="찬양 제목으로 검색"
          placeholder="찬양 제목으로 검색"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-9 pl-8"
        />
      </div>
      {catalog.status === "loading" && (
        <p role="status" className="text-sm text-muted-foreground">
          곡 목록을 불러오는 중이에요
        </p>
      )}
      {catalog.status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          곡 목록을 불러오지 못했어요
        </p>
      )}
      {catalog.status === "success" && (
        <>
          <p className="text-xs text-muted-foreground">{results.length}곡</p>
          {results.length > 0 ? (
            <ul className="divide-y divide-border rounded-lg border border-border">
              {results.map((song) => {
                const added = isInSetlist(song.id);
                return (
                  // 행 클릭은 마우스용 지름길이다. 키보드는 행 안의 버튼을 쓴다
                  <li
                    key={song.id}
                    onClick={() => onToggleSong(song.id)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm hover:bg-muted",
                      added && "bg-muted/50",
                    )}
                  >
                    <span className="min-w-0 flex-1 break-keep">{song.title}</span>
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      {song.slideCount}장
                    </span>
                    <Button
                      type="button"
                      size="xs"
                      variant={added ? "secondary" : "outline"}
                      aria-pressed={added}
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleSong(song.id);
                      }}
                    >
                      {added ? <CheckIcon aria-hidden /> : <PlusIcon aria-hidden />}
                      {added ? "담김" : "추가"}
                    </Button>
                  </li>
                );
              })}
            </ul>
          ) : trimmed === "" ? (
            <p className="text-sm text-muted-foreground">찬양 제목을 입력하세요</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              &ldquo;{trimmed}&rdquo; 검색 결과가 없어요. 다른 키워드로 검색해 보세요
            </p>
          )}
        </>
      )}
    </section>
  );
}
