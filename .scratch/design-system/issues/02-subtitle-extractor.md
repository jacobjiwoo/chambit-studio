# 02: 자막 추출기 옮기기

Type: task
Status: resolved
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

## Comments

### 2026-11-29 구현 메모

- 더 받을 컴포넌트·토큰은 없었다. `Button`, `buttonVariants`, `Dialog`와 01의 토큰으로 다 맞췄다.
- `chips.tsx`의 칩은 `Badge`가 아니라 `Button`(`variant="outline" size="sm"`)에 톤 색을 입혔다. 칩은 눌러서 상세를 펴고 접는 단추라 `aria-expanded`와 초점 표시가 필요한데, `Badge`는 누를 수 없는 이름표다.
- `preview-modal.tsx`는 `Dialog`로 바꿨다. 브라우저에서 확인한 것: Esc·바깥 누르기·닫기 단추로 닫힌다. 안을 누르거나 원문을 드래그하다 바깥에서 손을 떼도 닫히지 않는다(전 코드는 이때 click이 공통 조상인 바깥 막에 떨어져 닫혔을 것이다. 눈으로 확인하지는 않았다). 열면 초점이 닫기 단추로 가고, 닫으면 `미리보기`로 돌아온다. 열려 있는 동안 페이지 스크롤이 잠긴다. 전에는 초점 이동과 스크롤 잠금이 없었다. Tab으로 모달 안을 도는지(초점 가두기)는 자동화 브라우저에서 결과가 갈려 확인하지 못했다. 사람이 본다.
- 자동 테스트는 더하지 않았다. 대화상자 동작을 보려면 DOM 환경(jsdom 또는 happy-dom, Testing Library)과 `@/` 별칭을 푸는 vitest 설정이 필요하다. 둘 다 공유 파일(`package.json`, 루트 설정)이라 이 티켓에서 건드리지 않았다. 컴포넌트 테스트를 둘지는 integration branch에서 정한다.
- 원고·자막 패널에서 고른 장의 강조(`bg-red-50 ring-red-300`, `border-red-400`)는 `destructive` 토큰으로 옮겼다. 원래 모양을 지키려고 그랬는데, 정상 화면에 danger 색이 도는 셈이다. "정상은 무색"에 맞추려면 `ring`·`primary` 같은 무채색 강조로 바꿀지 사람이 정한다.
- 모르는 색 물결 밑줄(`decoration-orange-500`)은 `decoration-warning`(amber-700)이 됐다. 조금 어두운 주황이다.
- 이모지·글리프(📄 ✕ 🔍 ⚠ ⤓ ▲▼)는 `lucide-react` 아이콘으로 바꿨다.
- `follow.ts`의 노란 깜빡임(`#fef08a`)은 Web Animations 키프레임의 hex 값이라 그대로 뒀다. 원고 표기 셋과 겹치지 않는 "부름" 색이라 토큰에 대응하는 것이 없다.

### 2026-11-29 옮기다 찾은 동작 문제 (고치지 않음)

- 두 패널의 sticky 제목(`원고`, `자막 N장`)이 스크롤하지 않은 상태에서도 첫 줄 윗부분을 20px쯤 가린다. `-mt-5 pt-5`로 패널 padding을 덮으려는 의도인데, Chrome에서 sticky 요소가 패널 padding 안쪽(`top: 0` = padding 끝)에 붙어 제자리보다 20px 아래로 내려온다. 01 전 코드에서도 같다. 색과 상관없어 따로 다룬다.

### 2026-11-29 code-review 뒤 (`fix/design-system-review`)

- 칩 톤 이름을 색(`amber`·`neutral`)에서 뜻(`warning`·`muted`)으로 바꾸고, 톤별 class를 `TONE` map 하나에 모았다.
- 상세 목록의 "원고에서 보기" 행은 `Button`으로 바꾸지 않고 네이티브 `<button>`으로 둔다. 단추 모양이 아니라 목록 행이다 — 여러 줄(문단 맥락 `line-clamp-2`), 말줄임, 톤 배경과 테두리, 왼쪽 정렬을 가진다. `Button`으로 바꾸면 고정 높이, `whitespace-nowrap`, 가운데 정렬, 글자 크기·굵기를 거의 다 `className`으로 덮어써야 해서 칩·큰 단추에서 없앤 덮어쓰기를 다시 만든다. Tab으로 오면 브라우저 초점 외곽선이 `globals.css`의 `outline-ring/50` 색으로 보인다(브라우저에서 확인).
- 결과 화면의 큰 단추(헤더 미리보기·받기, 안내 화면 다른 파일 올리기, 드롭존 파일 고르기 표시)는 `_components/big-button.tsx`의 `BigButton`·`bigButtonClass`로 모았다.

### 2026-11-29 integration branch에서 정한 것

- 사람이 정했다: 고른 장 강조를 `destructive`에서 무채색(`primary`·`accent`)으로 바꾼다. 빨강은 고칠 일에만 쓴다.
