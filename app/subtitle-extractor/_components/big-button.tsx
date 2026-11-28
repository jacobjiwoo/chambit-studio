import type { ComponentProps } from "react";

import { Button, buttonVariants } from "@/app/_components/ui/button";
import { cn } from "@/app/_lib/utils";

type BigVariant = "default" | "outline";

/**
 * 화면마다 하나뿐인 다음 걸음(파일 고르기, 받기, 다른 파일 올리기)의 크기. `lg`보다 한 단계 크고
 * 굵다. 테두리 단추는 높이만 같고 글자는 물러선다 — 받기 옆에 서도 받기가 주인공이다.
 */
const BIG: Record<BigVariant, string> = {
  default: "h-11 px-6 text-base font-bold",
  outline: "h-11 px-4",
};

export function BigButton({
  variant = "default",
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "variant" | "size"> & { variant?: BigVariant }) {
  return <Button variant={variant} size="lg" className={cn(BIG[variant], className)} {...props} />;
}

/** 단추처럼 보이기만 하는 요소의 class. 단추 안에 단추를 둘 수 없는 자리(드롭존)가 쓴다 */
export function bigButtonClass({ variant = "default", className }: { variant?: BigVariant; className?: string } = {}) {
  return cn(buttonVariants({ variant, size: "lg" }), BIG[variant], className);
}
