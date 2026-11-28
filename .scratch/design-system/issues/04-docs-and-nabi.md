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
