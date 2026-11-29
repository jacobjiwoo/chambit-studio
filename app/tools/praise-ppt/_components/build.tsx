import { useState } from "react";
import { DownloadIcon, LoaderCircleIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@/app/_components/ui/dialog";

import type { Plan } from "../_lib/plan";
import { pptxFileName, writePptx } from "../_lib/pptx";
import { ClosableDialogContent } from "./closable";

/**
 * 만들기 버튼과 만들기 창(10). 창의 상태(진행 중·성공·실패)와 `.pptx` 쓰기 모듈은 10이 이
 * 컴포넌트 아래에 둔다.
 */
export type BuildProps = {
  /** "PPT 만들기 · N곡". 0이면 버튼을 막는다 */
  songCount: number;
  /**
   * 지금 셋리스트의 생성 계획. 실패면 사유를 실패 창에 그대로 보인다. "다시 시도"도 이 계획으로
   * 다시 만든다
   */
  plan: Plan;
};

/** 만들기 창의 상태. 닫은 뒤에도 남겨 두어 닫히는 동안 내용이 비지 않게 한다. */
type BuildState =
  | { kind: "progress" }
  | { kind: "success"; blob: Blob; fileName: string; songCount: number; slideCount: number }
  | { kind: "error"; message: string };

export function Build({ songCount, plan }: BuildProps) {
  const [state, setState] = useState<BuildState | null>(null);
  const [open, setOpen] = useState(false);

  const build = async () => {
    setOpen(true);
    if (!plan.ok) {
      setState({ kind: "error", message: plan.error });
      return;
    }
    setState({ kind: "progress" });
    try {
      const blob = await writePptx(plan.slides);
      setState({
        kind: "success",
        blob,
        fileName: pptxFileName(new Date()),
        songCount,
        slideCount: plan.slides.length,
      });
    } catch (error) {
      setState({
        kind: "error",
        message: error instanceof Error ? error.message : "PPT를 만들지 못했습니다",
      });
    }
  };

  return (
    <>
      <Button type="button" size="lg" disabled={songCount === 0} onClick={build}>
        PPT 만들기 · {songCount}곡
      </Button>
      {state && <BuildDialog open={open} state={state} onClose={() => setOpen(false)} onRetry={build} />}
    </>
  );
}

/**
 * 만들기 창. 진행 중에는 닫기 버튼이 없고 Esc·바깥 클릭도 막는다. 성공·실패 창은 Esc, 바깥 클릭,
 * 닫기로 닫힌다. 닫으면 Base UI가 닫힘 움직임을 낸 뒤 초점을 연 단추로 돌려준다.
 */
function BuildDialog({
  open,
  state,
  onClose,
  onRetry,
}: {
  open: boolean;
  state: BuildState;
  onClose: () => void;
  onRetry: () => void;
}) {
  const closable = state.kind !== "progress";

  return (
    <Dialog
      open={open}
      // 열림 상태는 `Build`가 쥔다. 진행 중의 닫기 요청(Esc)은 무시해서 창이 그대로 남는다
      onOpenChange={(next) => {
        if (!next && closable) onClose();
      }}
      disablePointerDismissal={!closable}
    >
      <ClosableDialogContent showCloseButton={closable} aria-busy={!closable}>
        {renderBody()}
      </ClosableDialogContent>
    </Dialog>
  );

  function renderBody() {
    switch (state.kind) {
      case "progress":
        return (
          <div role="status" className="flex items-center gap-3 py-2">
            <LoaderCircleIcon aria-hidden className="size-5 animate-spin text-muted-foreground" />
            <DialogTitle>PPT를 만드는 중…</DialogTitle>
          </div>
        );
      case "success":
        return (
          <>
            <DialogHeader>
              <DialogTitle>PPT를 만들었어요</DialogTitle>
            </DialogHeader>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
              <dt className="text-muted-foreground">파일 이름</dt>
              <dd className="break-all">{state.fileName}</dd>
              <dt className="text-muted-foreground">곡 수</dt>
              <dd>{state.songCount}곡</dd>
              <dt className="text-muted-foreground">슬라이드 수</dt>
              <dd>{state.slideCount}장</dd>
              <dt className="text-muted-foreground">크기</dt>
              <dd>{(state.blob.size / 1024 / 1024).toFixed(2)} MB</dd>
            </dl>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                새로 만들기
              </Button>
              <Button type="button" onClick={() => download(state.blob, state.fileName)}>
                <DownloadIcon aria-hidden />
                다운로드
              </Button>
            </DialogFooter>
          </>
        );
      case "error":
        return (
          <>
            <DialogHeader>
              <DialogTitle>PPT를 만들지 못했어요</DialogTitle>
            </DialogHeader>
            <p role="alert" className="break-all text-destructive">
              {state.message}
            </p>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                닫기
              </Button>
              <Button type="button" onClick={onRetry}>
                다시 시도
              </Button>
            </DialogFooter>
          </>
        );
    }
  }
}

/** Blob의 object URL을 가진 링크를 눌러 받고, 받은 뒤 URL을 해제한다. */
function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  // 같은 틱에 해제하면 내려받기가 시작되기 전에 URL이 사라질 수 있다
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
