# 03: 찬양 PPT 옮기기

Type: task
Status: ready-for-agent
Blocked by: 01

## 무엇을 하나

`/tools/praise-ppt`의 모양을 [01](01-foundation.md)이 깐 토큰과 컴포넌트로 옮긴다. 동작은 바꾸지 않는다. 손대기 전에 [.scratch/praise-ppt/spec.md](../../praise-ppt/spec.md)를 읽는다.

1. **색과 radius** — `app/tools/praise-ppt/_components/`의 팔레트 색을 토큰 유틸리티로, 섞인 radius를 토큰(`rounded-md`·`rounded-lg` 등 `--radius`에서 나온 값)으로 바꾼다. 슬라이드 썸네일 위의 배경색처럼 **PPT 내용의 색**은 토큰이 아니니 그대로 둔다.
2. **컴포넌트** — 단추는 `Button`, 검색칸은 `Input`을 쓴다. 파일 고르기(`ppt-upload.tsx`, `background-drawer.tsx`)는 숨은 `<input type="file">`을 두고 `Button`으로 연다.
3. **대화상자** — `build.tsx`와 `slide-editor.tsx`의 네이티브 `<dialog>`를 `Dialog`로 바꾼다. `background-drawer.tsx`가 옆에서 나오는 판이면 `Sheet`를 쓴다.
4. **끌어서 정렬** — `setlist-order.tsx`의 dnd-kit은 그대로 둔다. 끌기 손잡이 아이콘은 lucide로, 카드와 끄는 중 모양은 토큰으로 바꾼다. 키보드 정렬(user story 16)이 그대로 되는지 확인한다.

## 공유 파일은 건드리지 않는다

02–05는 01 뒤에 병렬로 돈다. 그래서 `package.json`, `pnpm-lock.yaml`, `app/globals.css`, `app/_components/ui/`, `components.json`을 고치지 않는다. 01이 받아 둔 컴포넌트(`button`, `dialog`, `input`, `sheet`, `badge`, `alert`)와 토큰만 쓴다. 컴포넌트나 토큰이 더 필요하면 지금 있는 것으로 임시로 맞추고, 무엇이 왜 필요한지 이 티켓 Comments에 적는다. 받는 일은 integration branch에서 따로 한다.

## 끝난 조건

- `app/tools/praise-ppt/_components/`에 `neutral-*`·`amber-*`·`red-*`·`blue-*` 유틸리티가 없다.
- 곡 검색 → 담기 → 순서 바꾸기(마우스·키보드) → 슬라이드 빼기 → 배경 정하기 → PPT 올리기 → 내려받기를 한 번 해 보고, 받은 `.pptx`가 01 전과 같다.
- 대화상자마다 Esc, 바깥 클릭, 닫기 단추로 닫히고, 닫힌 뒤 초점이 연 단추로 돌아간다.
- `pnpm lint && pnpm typecheck && pnpm test`가 통과한다.
