import { OctagonAlertIcon, TriangleAlertIcon, type LucideIcon } from "lucide-react";

import { Alert } from "@/app/_components/ui/alert";
import { cn } from "@/app/_lib/utils";

/**
 * MDX 본문의 주의·경고 상자. `mdx-components.tsx`에 등록해 import 없이 `<Callout>`으로 쓴다.
 *
 * 종류는 원문의 시각적 구분 두 가지다(.scratch/nabi-manual/issues/04-callout-types.md).
 * `warning`은 `※` + 굵은 글씨 문단, `danger`는 빨간 굵은 밑줄 문단이다. 색은 `warning`이
 * `--warning`, `danger`가 `--destructive`다.
 *
 * 아이콘과 색만 넣고 "주의" 같은 글자 라벨은 넣지 않는다. 원문에 없는 글이 되기 때문이다.
 * 그래서 shadcn `Alert`의 `AlertTitle`을 쓰지 않고, 본문은 MDX 문단을 그대로 담는다.
 *
 * `Alert`의 기본값 중 셋을 바꾼다. 원문의 일부라 알림처럼 읽어 주지 않도록 `role`을
 * `note`로, 본문 글자와 같도록 `text-sm`을 `text-base`로, 아이콘이 글자색이 아닌 종류의
 * 색을 따르도록 `*:[svg]:text-*`를 준다.
 *
 * 루트 `mdx-components.tsx`가 쓰므로 `app/_components`에 둔다. 라우트의 private folder는
 * 루트에서 import할 수 없다.
 */
type CalloutType = "warning" | "danger";

const STYLES: Record<CalloutType, { className: string; Icon: LucideIcon }> = {
  warning: {
    className: "border-warning/30 bg-warning/10 *:[svg]:text-warning",
    Icon: TriangleAlertIcon,
  },
  danger: {
    className: "border-destructive/30 bg-destructive/10 *:[svg]:text-destructive",
    Icon: OctagonAlertIcon,
  },
};

export function Callout({ type, children }: { type: CalloutType; children: React.ReactNode }) {
  const { className, Icon } = STYLES[type];

  return (
    <Alert
      role="note"
      className={cn("mt-4 px-4 py-3 text-base has-[>svg]:gap-x-3", className)}
    >
      <Icon aria-hidden className="mt-0.5 size-5" />
      <div className="min-w-0 [&>:first-child]:mt-0">{children}</div>
    </Alert>
  );
}
