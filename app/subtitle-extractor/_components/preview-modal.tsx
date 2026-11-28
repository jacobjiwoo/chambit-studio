"use client";

import { DownloadIcon, XIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/app/_components/ui/dialog";

import { toNabiBody } from "../_lib/nabi-cg";

/**
 * 받기 전 마지막 확인 — 자막 목록이 아니라 **파일에 들어갈 원문 그대로**.
 *
 * 목록은 장 단위로 끊어 보여줄 뿐 나비CG가 실제로 읽을 모습과 생김새가 다르다. 카드 사이의
 * 여백은 화면이 낸 것이고 파일의 빈 줄은 나비CG의 **페이지 구분**이라, 둘이 닮았다는 것이
 * 같다는 뜻이 아니다.
 *
 * **받기가 모달 안에도 있다.** 확인한 뒤 닫고 헤더의 버튼을 다시 찾는 걸음이 생기면, 확인이
 * 받기의 일부가 아니라 받기 앞의 장애물이 된다. `onDownload`를 헤더와 **같은 것으로** 받으므로
 * 두 버튼이 다른 파일을 떨굴 길이 없다.
 *
 * 닫는 길은 셋이다 — Esc, 바깥 누르기, 닫기 단추. 확인만 하고 나가는 것이 이 모달의 흔한
 * 끝이라, 그 길이 마우스로 닫기 단추를 겨누는 것뿐이면 방송 직전에 열어 본 사람에게는 그것도
 * 한 걸음이다. 셋 다 `Dialog`(Base UI)가 낸다. 초점을 모달 안에 가두고 닫으면 연 단추로
 * 돌려준다.
 *
 * 바깥 누르기는 **누르기 시작한 자리**로 판단한다. 원문을 드래그해 읽다가 손을 바깥에서 떼도
 * 닫히지 않는다 — 확인하던 자리를 잃지 않는다.
 */
export function PreviewModal({
  open,
  name,
  subtitles,
  onDownload,
  onClose,
}: {
  open: boolean;
  name: string;
  subtitles: string[];
  onDownload: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      {/* 크기는 원래 모달을 따른다 — 원문을 읽을 너비(`max-w-2xl`)와, 화면 가장자리에서
          2rem씩 띄운 높이. 기본 단추는 영어 이름이라 끄고 아래에 한국어 이름으로 둔다 */}
      <DialogContent
        showCloseButton={false}
        aria-label="받을 파일 미리보기"
        className="flex max-h-[calc(100%-4rem)] max-w-[calc(100%-4rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-3">
          {/* `min-w-0`이 없으면 flex 항목의 최소 너비가 내용 너비라 긴 파일명이 닫기 단추를
              밀어낸다 — 자르라고 시킨 자리에서 자르지 않는다 */}
          <span className="min-w-0 truncate font-mono text-sm text-muted-foreground">{name}</span>
          <DialogClose
            render={<Button variant="ghost" size="icon-sm" className="text-muted-foreground" />}
            aria-label="닫기"
          >
            <XIcon />
          </DialogClose>
        </div>

        {/* 나비CG가 실제로 읽을 바로 그 글. 장 구분이 빈 줄이므로 **빈 줄로 보인다** —
            페이지가 제대로 갈릴지 미리 아는 통로가 이 여백이다.

            원고 19장이면 이 안이 스크롤한다. `min-h-0`이 없으면 flex 항목의 최소 높이가
            내용 높이라 모달이 화면 밖으로 자란다 */}
        <pre className="min-h-0 flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed whitespace-pre-wrap">
          {toNabiBody(subtitles)}
        </pre>

        {/* 손으로 맞추던 형식이 제대로 들어갔는지 여기서 확인한다 */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/50 px-5 py-3">
          <span className="font-mono text-xs text-muted-foreground">
            UTF-8 BOM · CRLF · 자막 {subtitles.length}장 · 장 구분은 빈 줄
          </span>
          <Button size="lg" onClick={onDownload} className="h-10 px-5 font-bold">
            <DownloadIcon />
            받기
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
