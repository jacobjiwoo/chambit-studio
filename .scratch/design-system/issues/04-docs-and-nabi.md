# 04: 문서 공통 틀·MDX 본문·NABI 매뉴얼 옮기기

Type: task
Status: ready-for-agent
Blocked by: 01

## 무엇을 하나

두 문서가 함께 쓰는 틀과 본문 스타일, 그리고 `/docs/nabi`를 [01](01-foundation.md)의 토큰으로 옮긴다. 손대기 전에 [.scratch/nabi-manual/map.md](../../nabi-manual/map.md)를 읽는다.

1. **MDX 본문** — `mdx-components.tsx`는 요소별 매핑을 그대로 두고, 팔레트 색만 토큰으로 바꾼다. 링크는 `text-link`, 표 테두리와 머리칸은 `border-border`·`bg-muted`, 인라인 코드는 `bg-muted font-mono`다. 본문에 shadcn 컴포넌트를 들이지 않는다.
2. **Callout** — `app/_components/callout.tsx`의 `warning`은 `--warning`, `danger`는 `--destructive`로 그린다. 아이콘은 lucide(`TriangleAlert`, `OctagonAlert`)로 바꿔도 된다. "주의" 같은 글자 라벨을 넣지 않는다는 원칙은 그대로다. `Alert`를 쓸지는 생김새를 보고 정하되, 원문에 없는 글(제목)을 더하지 않는다.
3. **문서 공통 틀** — `app/docs/_components/`(`docs-shell.tsx`, `sidebar-page-link.tsx`, `page-link-list.tsx`)의 색을 토큰으로 바꾼다.
4. **NABI** — `app/docs/nabi/_components/`의 색을 토큰으로 바꾼다.

## 공유 파일은 건드리지 않는다

02–05는 01 뒤에 병렬로 돈다. 그래서 `package.json`, `pnpm-lock.yaml`, `app/globals.css`, `app/_components/ui/`, `components.json`을 고치지 않는다. 01이 받아 둔 컴포넌트(`button`, `dialog`, `input`, `sheet`, `badge`, `alert`)와 토큰만 쓴다. 컴포넌트나 토큰이 더 필요하면 지금 있는 것으로 임시로 맞추고, 무엇이 왜 필요한지 이 티켓 Comments에 적는다. 받는 일은 integration branch에서 따로 한다.

## 끝난 조건

- `mdx-components.tsx`, `app/_components/callout.tsx`, `app/docs/_components/`, `app/docs/nabi/`에 `neutral-*`·`amber-*`·`red-*`·`blue-*` 유틸리티가 없다.
- NABI 매뉴얼에서 표, 그림, `Callout` 두 종류, `Unconfirmed`가 있는 페이지를 하나씩 열어 01 전후를 나란히 보고 사람이 확인한다.
- `pnpm lint && pnpm typecheck && pnpm test`가 통과한다.

## Comments

### 2026-11-29 구현 메모

- `Callout`은 shadcn `Alert`로 그린다. `AlertTitle`은 쓰지 않아 원문에 없는 글이 생기지 않는다. `Alert` 기본값 중 `role="alert"`는 `note`로(원문의 일부라 알림처럼 읽히면 안 된다), `text-sm`은 `text-base`로 바꿨다. 아이콘은 lucide `TriangleAlertIcon`·`OctagonAlertIcon`이고, `Alert`가 아이콘을 글자색으로 칠하므로 `*:[svg]:text-warning`·`*:[svg]:text-destructive`로 종류의 색을 준다. 상자는 `border-*/30 bg-*/10`이다.
- 문서 사이드바는 shadcn sidebar 토큰(`bg-sidebar`, `border-sidebar-border`, `bg-sidebar-accent`)을 쓴다. 지금 보는 페이지의 바탕이 예전 `neutral-200`에서 `sidebar-accent`(neutral-100 상당)로 옅어졌다. 사이트 헤더의 지금 메뉴(`bg-muted` + 굵게)와 같은 방식이다. 더 짙은 강조가 필요하면 토큰을 더해야 한다.
- 표 테두리가 `neutral-300`에서 `border`(neutral-200 상당)로 옅어졌다. 01 토큰 체계에 그보다 짙은 테두리 토큰이 없다.
- 코드 블록(`pre`)은 `bg-primary text-primary-foreground`로 어두운 바탕을 유지했다. NABI 본문에는 코드 블록이 없어 눈으로 보지 못했다.
- radius는 `rounded`(고정 0.25rem)를 토큰 기반 `rounded-sm`(인라인 코드)·`rounded-md`(사이드바 링크)로 바꿨다.
- NABI 매뉴얼에는 `<Unconfirmed>`를 쓰는 페이지가 없다. 확인 필요는 `{/* 확인 필요: … */}` 주석이라 화면에 나오지 않는다. 끝난 조건의 `Unconfirmed` 확인은 방송 시스템 문서(05)에서 본다.
- 이 변경을 테스트로 고정하지 않았다. 바뀐 것은 class뿐이고 컴포넌트를 렌더하는 테스트 환경(jsdom 등)이 없다. 팔레트 색이 남지 않았는지 보는 검사가 필요하면 02–05가 다 모인 뒤 integration branch에서 한 번 더하는 편이 겹치지 않는다.
