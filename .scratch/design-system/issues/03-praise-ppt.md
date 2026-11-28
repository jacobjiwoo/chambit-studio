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

## Comments

### 2026-11-29 구현 메모

- **확인한 것** — 브라우저(`pnpm dev`, localhost:3000)에서 곡 검색 → 담기(버튼·행) → 키보드 정렬(Space·↓·Space) → 슬라이드 빼기 → 곡별 배경(남색)·공통 배경(크림) → PPT 올리기(`fixtures/` 실물 `.pptx`) → 만들기 → 다운로드까지 한 번 했다.
- **`.pptx`가 같은지** — 01 직후(a36dd7e)와 옮긴 뒤에 같은 셋리스트로 만든 `.pptx`의 ZIP 항목별 CRC32·크기 목록(시각이 들어가는 `docProps/core.xml` 제외, 159개)의 SHA-256이 같았다. 다운로드 링크 클릭은 페이지에서 막고 Blob만 받아 비교했다. 회귀 방지로 `_lib/pptx.test.ts`를 더했다.
- **대화상자** — 슬라이드 편집(Dialog)·배경 서랍(Sheet)·만들기 성공/실패 창(Dialog)이 Esc, 바깥 클릭, 닫기 단추로 닫히고 초점이 연 단추로 돌아간다. 만들기 진행 중에는 Esc·바깥 클릭이 막히고 닫기 단추가 없다.
- **옮기다 찾은 동작 문제(고쳐짐)** — 01 전에는 슬라이드 편집 창을 Esc로 닫아도 초점이 "슬라이드 편집" 단추로 돌아오지 않았다. 루트가 `<dialog>`를 `close()` 없이 빼 버려서 브라우저의 초점 복귀가 일어나지 않았다. Base UI Dialog로 바꾸면서 이 티켓의 끝난 조건대로 돌아온다.
- **옮기다 찾은 동작 문제(그대로 둠)** — 끌기 손잡이에 `touch-action: none`이 없어 터치 화면에서는 끌기가 스크롤과 다툰다. 01 전과 같아서 손대지 않았다. dnd-kit 문서는 PointerSensor 손잡이에 `touch-none`을 권한다.
- **더 필요한 것** — `app/_components/ui/dialog.tsx`·`sheet.tsx`의 닫기 단추 스크린 리더 문구가 영어(`Close`)다. 생성 파일이라 고치지 않았다. integration branch에서 한국어로 바꿀 방법(생성 파일 예외, 감싸기, `showCloseButton={false}` 뒤 자체 단추)을 정해야 한다. 02·04·05도 같은 문제를 만난다.
- **개발 환경** — R2 이미지의 CORS가 `http://localhost:3000`만 연다. 다른 포트의 `pnpm dev`에서는 썸네일은 보여도 PPT 만들기가 "슬라이드 이미지를 받지 못했습니다"로 실패한다. worktree를 여럿 띄울 때 걸린다.
- **사람이 볼 것** — 데스크톱·휴대폰에서 전체 모양, 실제 터치 기기에서 끌어서 정렬, Windows에서 Malgun Gothic으로 나오는지.
