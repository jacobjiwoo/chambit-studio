# 01: 기반 — shadcn·토큰·폰트와 사이트 틀

Type: task
Status: resolved
Blocked by: —

## 무엇을 하나

[spec](../spec.md)의 "정한 것"을 코드의 기반으로 깐다. 결정의 이유는 [ADR 0002](../../../docs/adr/0002-shadcn-on-base-ui.md)에 있다.

1. **shadcn 초기화** — CLI로 `components.json`을 만들고 primitive를 Base UI로 고른다. 고르는 방법(옵션 이름, 프리셋 이름)은 지금 shadcn 문서를 읽고 확인한다. 추측해서 쓰지 않는다. alias는 `ui → @/app/_components/ui`, `utils → @/app/_lib/utils`, `hooks → @/app/_components`, base color는 `neutral`, 아이콘은 `lucide`다.
2. **컴포넌트** — 02–05가 쓸 것을 여기서 모두 받는다: `button`, `dialog`, `input`, `sheet`(03 배경 서랍), `badge`(02 칩), `alert`(04 Callout 후보). 라우트 티켓은 서로 병렬로 돌고 `package.json`·`pnpm-lock.yaml`·`globals.css`·`app/_components/ui/`를 건드리지 않으므로, 여기서 빠뜨리면 integration branch에서 따로 받아야 한다. 받은 파일은 고치지 않는다.
3. **토큰** — `app/globals.css`를 shadcn 토큰 체계로 바꾼다.
   - 라이트만 둔다. `prefers-color-scheme` 블록과 `.dark` 변수를 지운다(CLI가 넣으면 지운다. `globals.css`는 생성 파일이 아니다).
   - `--warning`·`--warning-foreground`(amber 계열), `--link`를 더하고 `@theme inline`에 연결해 `text-warning`, `bg-warning/10`, `text-link`처럼 쓸 수 있게 한다.
   - `--font-sans`: `system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`. `--font-mono`: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
   - `body`의 `font-family: Arial` 규칙을 지운다.
4. **폰트** — `app/layout.tsx`에서 `next/font/google`의 Geist·Geist Mono를 지운다.
5. **사이트 틀** — `app/_components/site-header.tsx`, `site-footer.tsx`, `app/page.tsx`, `app/_components/unconfirmed.tsx`의 팔레트 색을 토큰 유틸리티로 바꾼다. 헤더 메뉴 단추 같은 단추는 `Button`을 쓴다. `callout.tsx`는 04가 한다.
6. **구조 규칙** — [project-structure.md](../../../.claude/rules/project-structure.md)를 고친다.
   - 루트 표에 `components.json` 행을 더한다(없으면 CI `Repository structure` step이 떨어진다).
   - "코드는 쓰는 라우트 안에 둔다"에 예외를 적는다. `app/_components/ui/`와 `app/_lib/utils.ts`는 shadcn CLI가 만들고, 처음부터 공통이며, 손으로 고치지 않는다. ADR 0002를 잇는다.
7. **lint** — 생성 파일이 `pnpm lint`(파일 이름 kebab-case, import 방향)를 통과하는지 본다. 통과하지 않으면 생성 파일을 고치지 말고, `eslint.config.mjs`에서 `app/_components/ui/**`만 대상으로 그 규칙을 끄고 이유를 주석에 적는다(anatomy 복사본과 같은 방식).

## 건드리지 않는 것

- 라우트(`subtitle-extractor`, `tools/praise-ppt`, `docs`) 안의 파일. 토큰을 바꾸면 그쪽 모양이 조금 달라질 수 있는데, 그건 02–05가 맞춘다.
- `mdx-components.tsx`와 `callout.tsx`. 04가 한다.

## 끝난 조건

- `pnpm dev`로 홈, 헤더, 푸터를 열어 보면 시스템 폰트(Mac은 Apple SD Gothic Neo)로 나온다. 개발자 도구에서 웹 폰트 요청이 없다.
- `app/_components`(`ui/`와 `callout.tsx` 빼고)와 `app/page.tsx`에 `neutral-*`·`amber-*`·`red-*`·`blue-*` 유틸리티가 없다.
- OS를 다크 모드로 바꿔도 사이트는 라이트로 나온다.
- `pnpm lint && pnpm typecheck && pnpm test`, `pnpm build`가 통과한다. CI의 `Repository structure` step도 통과한다.

## Comments

### 2026-11-29 구현 메모 (02–05가 볼 것)

- `shadcn init -b base -p nova`로 초기화했다. `components.json`의 style은 `base-nova`다.
- 컴포넌트는 `@/app/_components/ui/{button,dialog,input,sheet,badge,alert}`에서 import한다. Base UI라 `asChild`가 없고 `render` prop을 쓴다.
- `cn`은 `cn` 패키지에서 온다. `app/_lib/utils.ts`는 다시 내보내기만 한다.
- 더한 토큰: `--warning`(amber-700), `--warning-foreground`(amber-50), `--link`(blue-700). 유틸리티는 `text-warning`, `bg-warning/10`, `text-link`다. 나머지는 shadcn neutral 표준 토큰, `--radius`는 0.625rem이다.
- `globals.css`의 `@custom-variant dark (&:is(.dark *))`는 일부러 남겼다. 지우면 생성 컴포넌트의 `dark:`가 OS 다크 모드에서 켜진다.
- lint 예외는 필요 없었다.
- `signal-flow.css`와 `anatomy/iso.css`에 `prefers-color-scheme: dark` 블록이 남아 OS 다크 모드에서 그림 안쪽만 어두워진다. 제외 영역이라 05에서 다룰지 정한다.
- 사람이 볼 것: Mac에서 한글이 Apple SD Gothic Neo로 나오는지, 데스크톱 헤더·푸터의 전체 모양.

### 2026-11-29 code-review 뒤 (`fix/design-system-review`)

- `app/_components/ui/badge.tsx`를 지웠다. 02의 칩은 누르는 단추라 `Button`을 썼고, 그 밖에 import하는 곳이 없었다. "미리 올리지 않는다"를 따라 쓰는 곳이 생길 때 `pnpm shadcn add badge`로 받는다(받은 파일은 고치지 않는다).
- 생성 파일 `ui/dialog.tsx`·`ui/sheet.tsx`의 기본 닫기 단추는 스크린 리더 이름이 영어 `Close`다. 생성 파일은 두고, 기본 닫기 단추를 쓰는 찬양 PPT의 `_components/closable.tsx`(`ClosableDialogContent`·`ClosableSheetContent`)에서 "닫기"로 단다. 다른 라우트가 기본 닫기 단추를 쓰게 되면 그 감싸개를 공통 조상으로 올린다.
