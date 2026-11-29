# 05: 방송 시스템 문서 옮기기

Type: task
Status: resolved
Blocked by: 01

## 무엇을 하나

`/docs/broadcast-system`의 틀을 토큰으로 옮긴다. 손대기 전에 [.scratch/broadcast-system/map.md](../../broadcast-system/map.md)와 `app/docs/broadcast-system/CLAUDE.md`를 읽는다.

1. **제외 영역** — anatomy 그림(`_components/anatomy/`, `_lib/anatomy/`, `iso.css`, `cg-output.css`, `device-figure.css`의 그림 안쪽)과 신호 흐름도(`signal-flow*.tsx`, `signal-flow.css`)의 안쪽은 [ADR 0001](../../../docs/adr/0001-signal-flow-from-data.md)의 시각 언어를 따르므로 건드리지 않는다. 그림을 감싸는 페이지 틀만 옮긴다.
2. **표와 목록** — `equipment-table.tsx`, `to-confirm-list.tsx`, `sidebar.tsx`, `page-links.tsx`의 색을 토큰으로 바꾼다.
3. **장비 그림 대화상자** — `device-figure-dialog.tsx`의 네이티브 `<dialog>`를 `Dialog`로 바꾼다. 대화상자의 틀(겉 판, 닫기 단추, 제목)만 바꾸고 안의 그림은 그대로 둔다. 지금 `.iso device-dialog` 클래스가 그림 크기와 배경을 정하고 있으면 그 부분은 안쪽 요소로 옮긴다. 장비 그림 모아 보기(`device-gallery`)에서 여는 경로도 확인한다.
4. **장비 그림 단추** — `device-figure-button.tsx`, `device-gallery-grid.tsx`의 단추는 `Button`을 쓰되 그림 썸네일 자체는 그대로 둔다.

## 공유 파일은 건드리지 않는다

02–05는 01 뒤에 병렬로 돈다. 그래서 `package.json`, `pnpm-lock.yaml`, `app/globals.css`, `app/_components/ui/`, `components.json`을 고치지 않는다. 01이 받아 둔 컴포넌트(`button`, `dialog`, `input`, `sheet`, `badge`, `alert`)와 토큰만 쓴다. 컴포넌트나 토큰이 더 필요하면 지금 있는 것으로 임시로 맞추고, 무엇이 왜 필요한지 이 티켓 Comments에 적는다. 받는 일은 integration branch에서 따로 한다.

## 끝난 조건

- 위 2–4의 파일에 `neutral-*`·`amber-*`·`red-*`·`blue-*` 유틸리티가 없다. 제외 영역은 이 검사에서 뺀다.
- 04와 병렬로 하므로 문서 공통 틀(사이드바 틀, MDX 본문, `Callout`)은 아직 옛 모양일 수 있다. 전후 비교는 이 티켓이 고친 부분만 본다. 전체 모양은 integration branch에 02–05가 모인 뒤 본다.
- 장비 목록표, 신호 흐름도, 장비 그림 모아 보기를 열고, 장비 그림 대화상자를 목록표와 모아 보기 양쪽에서 열어 01 전후를 나란히 보고 사람이 확인한다. 그림은 바뀌지 않았다.
- `pnpm lint && pnpm typecheck && pnpm test`가 통과한다.

## Comments

### 2026-11-29 구현 메모

- **표와 목록** — `equipment-table.tsx`의 칸 테두리·머리글을 `border-border`·`bg-muted`로, `to-confirm-list.tsx`의 링크를 `text-link`로, 우선순위 번호를 `bg-primary text-primary-foreground`로 바꿨다. `sidebar.tsx`와 `page-links.tsx`에는 팔레트 색이 없었다. `page-links.tsx`가 쓰는 `app/docs/_components/page-link-list.tsx`의 `text-blue-700`은 문서 공통 틀이라 04가 다룬다.
- **앵커로 연 행의 강조** — `target:bg-yellow-50`을 `target:bg-warning/10`으로 바꿨다. 노란 계열 토큰이 없어서 amber-700의 10%를 썼다. 옛 노랑보다 살구빛으로 보인다. 맞지 않으면 `--highlight` 같은 토큰을 integration branch에서 더한다.
- **장비 그림 대화상자** — 네이티브 `<dialog>`를 `Dialog`로 바꿨다. 겉 판(`DialogContent`), 제목(`DialogTitle`), 닫기(`DialogClose` + `Button variant="outline"`, 글자 "닫기")만 사이트 것이고, 그 안은 `.iso device-body`로 감싸 anatomy 그대로 둔다. 옛 `.device-dialog`가 정하던 너비(1040px), 높이, 휴대폰 전체 화면은 `DialogContent`의 class로 옮겼고, 판 배경은 anatomy-page에서 `bg-popover`가 됐다. 그림 판(`.iso-plate`)의 배경은 그대로다.
- **대화상자 동작** — 이름(`aria-label` "○○ 생김새"), 열 때 초점이 겉 판에 가는 것(`initialFocus`로 맞춤), 닫으면 연 단추로 초점이 돌아가는 것, Esc·바깥 누르기·닫기 단추로 닫히는 것, 다시 열면 앞 그림·고른 자리가 처음으로 돌아가는 것은 그대로다. 바뀐 것은 Base UI가 주는 것들이다: 열린 동안 페이지 스크롤이 잠기고, 뒤 배경이 옅은 흐림(`bg-black/10`)이 되고(옛 것은 짙은 반투명 검정), 열고 닫을 때 짧은 확대·흐려짐 움직임이 있다. 닫히는 동안 내용이 비지 않게 연 장비 id는 닫은 뒤에도 남겨 둔다.
- **장비 그림 단추** — 장비 목록표의 "생김새 보기"는 `Button variant="outline" size="xs"`다(옛 것은 밑줄 글자). 모아 보기 카드는 `Button variant="outline"`로 틀을 잡고 썸네일(`.gallery-art`)은 그대로 둔다. 신호 흐름도는 `DeviceFigureButton`에 `className="sf-link"`를 넘기는데 신호 흐름도 안쪽이라 그 경로는 옛 버튼 그대로 남겼다(`className`을 주면 그 class만 쓴다).
- **더 필요한 컴포넌트** — 대화상자 안의 앞·뒤 탭, 크게 보기, 단자 이름 목록 단추는 anatomy CSS 그대로다. 티켓이 틀만 바꾸라고 해서 두었다. 이것까지 사이트 모양으로 맞추려면 shadcn `Tabs`(앞·뒤)와 `Toggle`(크게 보기, 단자 고르기)이 필요하다. 다만 이 단추들은 그림 판과 붙어 있어 anatomy 언어로 두는 편이 맞을 수도 있다. 사람이 정한다.
- **테스트** — 이 저장소의 vitest는 node 환경이고 jsdom·Testing Library가 없어서, 대화상자의 열기·닫기·초점을 자동 테스트로 못 만들었다. 넣으려면 `package.json`에 `jsdom`(또는 `happy-dom`)과 `@testing-library/react`를 더해야 하므로 integration branch에서 따로 정한다. 대신 dev 서버를 브라우저로 열어 01 뒤(이 티켓 전)와 이 티켓 뒤를 같은 순서로 확인했다: 목록표 "생김새 보기"로 열기 → 초점이 겉 판 → 단자 이름 누르면 그림이 켜짐 → Esc로 닫기 → 초점이 그 단추로 → Enter로 다시 열기 → "닫기"·바깥 누르기로 닫기. 모아 보기 카드와 신호 흐름도의 "생김새 보기"에서도 열기·닫기·초점 복귀를 봤다. 휴대폰 너비(375px)에서 대화상자가 화면을 채운다.
- **OS 다크 모드에서 보이는 모양(제외 영역, 고치지 않음)** — 사이트는 라이트로 나오지만 `anatomy/iso.css`와 `signal-flow.css`의 `prefers-color-scheme: dark` 블록이 그림 안쪽만 어둡게 바꾼다. 브라우저에서 다크로 흉내 내 보니:
  - 모아 보기: 흰 카드 안에 검은 썸네일이 들어간다.
  - 장비 그림 대화상자: 겉 판은 흰데 그 안의 탭·그림 판·단자 단추는 검고, 그 사이 안내 글(`#a3a3a3`)과 설명(`#6e6e6e`)이 흰 바탕 위에 흐린 회색으로 나와 읽기 어렵다. 이 티켓 전에는 대화상자 전체가 anatomy-page라 다크에서 통째로 어두웠으니, 겉 판을 사이트 토큰으로 바꾼 뒤 섞임이 더 드러난다.
  - 신호 흐름도: 그림 판이 검고, 그 위 탭 글자가 흰 바탕에 흐리게 나온다.
  - 고치는 길은 둘이다. 두 CSS의 다크 블록을 지우거나, `iso.css`가 이미 아는 `data-theme="light"`를 `.iso` 요소에 주는 것이다(`.iso:not([data-theme="light"])`). 신호 흐름도 쪽은 같은 장치가 있는지 확인해야 한다. 어느 쪽이든 ADR 0001의 제외 영역을 건드리므로 integration branch에서 정한다.

### 2026-11-29 integration branch에서 정한 것

- 사람이 정했다: 그림 안쪽도 라이트로 고정한다. `anatomy/iso.css`와 `signal-flow.css`의 `@media (prefers-color-scheme: dark)` 블록을 지웠다. `iso.css`의 `data-theme="dark"` 블록은 남겼다(명시적으로 고를 때만 켜진다). 제외 영역 안을 손댄 유일한 예외다.
