import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";

import type { Background } from "../_lib/background";
import { countUsedSlides } from "../_lib/plan";
import { appliedBackground, type SetlistEntry } from "../_lib/setlist";
import type { Song } from "../_lib/song";
import { ClosableDialogContent } from "./closable";
import { SlideThumb } from "./slide-thumb";

/**
 * 슬라이드 편집 서랍(08). 루트는 곡을 찾았을 때만 그리고, 닫은 뒤에도 마지막 곡으로 남겨 두어
 * 닫히는 동안 내용이 비지 않게 한다. 콜백은 이 곡에 묶여 있다.
 */
export type SlideEditorProps = {
  open: boolean;
  song: Song;
  entry: SetlistEntry;
  commonBackground: Background;
  onToggleSlide: (index: number) => void;
  onIncludeAll: () => void;
  onExcludeAll: () => void;
  /** 완료, Esc, 바깥 클릭 */
  onClose: () => void;
};

export function SlideEditor({
  open,
  song,
  entry,
  commonBackground,
  onToggleSlide,
  onIncludeAll,
  onExcludeAll,
  onClose,
}: SlideEditorProps) {
  const total = song.slides.length;
  const used = countUsedSlides(song, entry);
  const background = appliedBackground(entry, commonBackground);

  return (
    // 닫으면 Base UI가 닫힘 움직임을 낸 뒤 초점을 연 단추로 돌려준다
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <ClosableDialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 p-0 sm:max-w-3xl">
        <DialogHeader className="border-b border-border p-4 pr-12">
          <DialogTitle>{song.title}</DialogTitle>
          <DialogDescription>사용할 슬라이드를 골라주세요 · 전체 {total}장</DialogDescription>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onIncludeAll}>
              전체 포함
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={onExcludeAll}>
              전체 제외
            </Button>
          </div>
        </DialogHeader>

        <ul className="grid min-h-0 flex-1 grid-cols-2 gap-3 overflow-y-auto p-4 sm:grid-cols-3 md:grid-cols-4">
          {song.slides.map((slide) => {
            const excluded = entry.excluded.has(slide.index);
            return (
              <li key={slide.index}>
                <button
                  type="button"
                  aria-pressed={!excluded}
                  onClick={() => onToggleSlide(slide.index)}
                  className="group flex w-full flex-col gap-1 rounded-lg p-1 text-left text-xs outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <SlideThumb
                    slide={slide}
                    background={background}
                    excluded={excluded}
                    className="w-full"
                  />
                  <span className={excluded ? "text-muted-foreground" : "font-medium"}>
                    {excluded ? "제외" : "포함"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <DialogFooter className="m-0 items-center sm:justify-between">
          <span className="text-muted-foreground">
            {used} / {total}장 사용
          </span>
          <Button type="button" onClick={onClose}>
            완료
          </Button>
        </DialogFooter>
      </ClosableDialogContent>
    </Dialog>
  );
}
