import type { ComponentProps } from "react";
import { XIcon } from "lucide-react";

import { Button } from "@/app/_components/ui/button";
import { DialogClose, DialogContent } from "@/app/_components/ui/dialog";
import { SheetClose, SheetContent } from "@/app/_components/ui/sheet";

/**
 * 오른쪽 위 닫기 단추가 붙은 창과 서랍. 생성 파일(`ui/dialog`, `ui/sheet`)의 기본 닫기 단추는
 * 스크린 리더 이름이 영어 `Close`라, 그것을 끄고 같은 자리·모양에 "닫기"를 단다. 생성 파일은
 * 고치지 않는다(ADR 0002).
 */
export function ClosableDialogContent({
  showCloseButton = true,
  children,
  ...props
}: ComponentProps<typeof DialogContent>) {
  return (
    <DialogContent {...props} showCloseButton={false}>
      {children}
      {showCloseButton && (
        <DialogClose render={<Button variant="ghost" className="absolute top-2 right-2" size="icon-sm" />}>
          <XIcon aria-hidden />
          <span className="sr-only">닫기</span>
        </DialogClose>
      )}
    </DialogContent>
  );
}

export function ClosableSheetContent({
  showCloseButton = true,
  children,
  ...props
}: ComponentProps<typeof SheetContent>) {
  return (
    <SheetContent {...props} showCloseButton={false}>
      {children}
      {showCloseButton && (
        <SheetClose render={<Button variant="ghost" className="absolute top-3 right-3" size="icon-sm" />}>
          <XIcon aria-hidden />
          <span className="sr-only">닫기</span>
        </SheetClose>
      )}
    </SheetContent>
  );
}
