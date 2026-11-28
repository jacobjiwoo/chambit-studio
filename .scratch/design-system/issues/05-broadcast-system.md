# 05: 방송 시스템 문서 옮기기

Type: task
Status: ready-for-agent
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
