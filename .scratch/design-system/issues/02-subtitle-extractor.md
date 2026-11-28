# 02: 자막 추출기 옮기기

Type: task
Status: ready-for-agent
Blocked by: 01

## 무엇을 하나

`/subtitle-extractor`의 모양을 [01](01-foundation.md)이 깐 토큰과 컴포넌트로 옮긴다. 동작은 바꾸지 않는다. 손대기 전에 [.scratch/subtitle-extractor/](../../subtitle-extractor/)의 `spec.md`를 읽는다.

1. **색** — `app/subtitle-extractor/_components/`의 팔레트 색을 토큰 유틸리티로 바꾼다.
   - `notice.tsx`의 톤은 `red → destructive`, `amber → warning`으로 그린다. 톤 이름(`guidance.ts`의 `Tone`)과 "무엇이 어느 톤인지"는 바꾸지 않는다. 색으로 셋이 갈린다는 설계(빨강은 고칠 일, 노랑은 확인할 일, 정상은 무색)는 그대로다.
   - `_lib/rules.ts`의 "빨간 글자"는 원고의 서식을 가리키는 도메인 말이다. 화면 색이 아니니 건드리지 않는다.
2. **컴포넌트** — 단추는 `Button`을 쓴다. `chips.tsx`가 `Badge`에 맞으면 쓰고, 맞지 않으면 `Button` variant나 토큰만 입힌다.
3. **대화상자** — `preview-modal.tsx`가 직접 짠 모달이면 `Dialog`로 바꾼다. 닫기(Esc, 바깥 클릭, 닫기 단추)와 초점 동작이 지금과 같거나 나아야 한다.
4. 화면을 꽉 채우는 높이 계산(헤더 `h-16`을 뺀다)은 그대로 둔다.

## 공유 파일은 건드리지 않는다

02–05는 01 뒤에 병렬로 돈다. 그래서 `package.json`, `pnpm-lock.yaml`, `app/globals.css`, `app/_components/ui/`, `components.json`을 고치지 않는다. 01이 받아 둔 컴포넌트(`button`, `dialog`, `input`, `sheet`, `badge`, `alert`)와 토큰만 쓴다. 컴포넌트나 토큰이 더 필요하면 지금 있는 것으로 임시로 맞추고, 무엇이 왜 필요한지 이 티켓 Comments에 적는다. 받는 일은 integration branch에서 따로 한다.

## 끝난 조건

- `app/subtitle-extractor/_components/`에 `neutral-*`·`amber-*`·`red-*`·`blue-*` 유틸리티가 없다.
- `fixtures/`의 원고로 정상, 거부, 빈 결과 화면을 하나씩 열어 01 전후를 나란히 보고 사람이 확인한다. 안내 문구와 다음 행동이 그대로 보인다.
- `pnpm lint && pnpm typecheck && pnpm test`가 통과한다.
