import Link from "next/link";

/**
 * 도구 목록.
 *
 * 방송실의 다음 도구가 가정이 아니라 예정이므로 목록은 미래 대비가 아니라 현재 요구다.
 */
export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-muted/50 px-6 py-24">
      <main className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold">참빛 스튜디오</h1>
        <p className="mt-2 text-muted-foreground">참빛교회 방송부 도구</p>

        <ul className="mt-10 space-y-3">
          <li>
            <Link
              href="/subtitle-extractor"
              className="block rounded-2xl border border-border bg-card p-6 text-card-foreground transition hover:border-ring"
            >
              <span className="font-semibold">설교 자막 추출기</span>
              <p className="mt-1 text-sm text-muted-foreground">
                한글 원고에서 빨간 글자를 뽑아 나비CG 임포트 파일로 만듭니다.
              </p>
            </Link>
          </li>
          <li>
            <Link
              href="/tools/praise-ppt"
              className="block rounded-2xl border border-border bg-card p-6 text-card-foreground transition hover:border-ring"
            >
              <span className="font-semibold">찬양 PPT</span>
              <p className="mt-1 text-sm text-muted-foreground">
                찬양을 골라 셋리스트를 짜고 예배용 PPT 한 벌로 내려받습니다.
              </p>
            </Link>
          </li>
          <li>
            <Link
              href="/docs/nabi"
              className="block rounded-2xl border border-border bg-card p-6 text-card-foreground transition hover:border-ring"
            >
              <span className="font-semibold">NABI 매뉴얼</span>
              <p className="mt-1 text-sm text-muted-foreground">
                Compix NABI User Manual을 웹 문서로 옮겼습니다.
              </p>
            </Link>
          </li>
          <li>
            <Link
              href="/docs/broadcast-system"
              className="block rounded-2xl border border-border bg-card p-6 text-card-foreground transition hover:border-ring"
            >
              <span className="font-semibold">방송 시스템</span>
              <p className="mt-1 text-sm text-muted-foreground">
                방송실 장비와 연결, 방송부 공식 용어를 정리했습니다.
              </p>
            </Link>
          </li>
        </ul>
      </main>
    </div>
  );
}
