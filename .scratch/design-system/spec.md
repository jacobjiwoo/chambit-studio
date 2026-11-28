# 디자인 시스템 도입 — 스펙

Status: ready-for-agent

2026-11-29 grilling에서 정한 것을 구현할 수 있게 옮긴다. 되돌리기 어려운 결정은 [ADR 0002](../../docs/adr/0002-shadcn-on-base-ui.md)에 있다.

## Problem Statement

사이트의 모양은 파일마다 Tailwind 유틸리티로 직접 정해져 있다. 색은 `neutral-*`·`amber-*`·`red-*`·`blue-*`를 그 자리에서 고르고, radius는 `rounded-lg`부터 `rounded-3xl`까지 섞여 있다. 토큰은 `--background`·`--foreground` 둘뿐이다. 그래서 같은 역할의 버튼·대화상자·안내 상자가 도구마다 조금씩 다르게 생겼다.

- 다크 모드 변수가 `globals.css`에 있지만 컴포넌트가 `bg-white` 같은 색을 박아 두어서 다크 모드는 깨진 채로 있다.
- `body`의 `font-family: Arial`이 Geist를 덮는다. Geist는 `latin`만 불러오므로 한글은 결국 시스템 폰트로 나온다.
- 대화상자는 네이티브 `<dialog>`를 세 곳에서 따로 짠다. 초점, 스크롤 잠금, 바깥 클릭 처리가 제각각이다.

## Solution

shadcn/ui를 Base UI primitive 위에 들이고, 색·radius·폰트를 `globals.css`의 토큰으로 모은다. 기반을 먼저 깔고 라우트를 하나씩 옮긴다. 작업은 integration branch `feat/design-system`에서 하고, 다 옮긴 뒤 `main`에 PR 하나로 들인다. `main`에는 반쯤 옮긴 상태가 나가지 않는다.

## 정한 것

| 항목 | 결정 |
| - | - |
| 컴포넌트 | shadcn/ui, primitive는 Base UI(`@base-ui/react`). Radix는 유지보수가 멈춰 쓰지 않는다 |
| 위치 | `components.json` alias: `ui → @/app/_components/ui`, `utils → @/app/_lib/utils`, `hooks → @/app/_components`. 루트 `components/`·`lib/`는 만들지 않는다 |
| 생성 파일 | `app/_components/ui/`의 파일은 고치지 않는다. 모양은 토큰으로, 동작 차이는 라우트의 `_components`에서 감싸서 낸다 |
| 테마 | 라이트만 지원한다. `prefers-color-scheme` 블록과 shadcn의 `.dark` 변수를 두지 않는다 |
| 폰트 | 웹 폰트를 쓰지 않는다. `--font-sans`: `system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`. `--font-mono`: `ui-monospace` 계열 시스템 글꼴. Geist, `next/font`, `body`의 Arial을 지운다 |
| 색 | base color는 `neutral`이다. 강조색을 따로 두지 않는다(`--primary`는 `neutral` 짙은 색) |
| 상태 색 | `--warning`(amber 계열)과 `--link`를 토큰으로 더한다. danger·오류는 `--destructive`를 쓴다 |
| 아이콘 | `lucide-react` |
| 대화상자 | 네이티브 `<dialog>` 세 곳을 shadcn `Dialog`로 바꾼다 |
| 끌어서 정렬 | dnd-kit은 그대로 두고 겉모습만 토큰을 따른다 |
| 문서 본문 | `mdx-components.tsx`와 `Callout`은 요소별 매핑을 유지하고 색·radius만 토큰으로 바꾼다 |
| 제외 | anatomy 그림과 신호 흐름도의 안쪽(ADR 0001의 시각 언어). 그림을 감싸는 페이지 틀만 토큰을 따른다 |

## 끝난 모습

- 도구와 문서의 버튼, 입력칸, 대화상자, 안내 상자가 같은 컴포넌트와 토큰에서 나온다.
- 제외 영역 밖의 `.tsx`에 Tailwind 팔레트 색 유틸리티(`neutral-*`, `amber-*`, `red-*`, `blue-*` 등)가 남지 않는다. 색은 토큰 유틸리티(`bg-background`, `text-muted-foreground`, `border-border`, `text-warning` …)로만 준다.
- 라우트마다 쓰는 사람이 하는 일은 그대로다. 동작은 바꾸지 않고 모양만 맞춘다.

## 티켓

| # | 티켓 | 막힘 |
| - | - | - |
| 01 | [기반: shadcn·토큰·폰트와 사이트 틀](issues/01-foundation.md) | — |
| 02 | [자막 추출기 옮기기](issues/02-subtitle-extractor.md) | 01 |
| 03 | [찬양 PPT 옮기기](issues/03-praise-ppt.md) | 01 |
| 04 | [문서 공통 틀·MDX 본문·NABI 매뉴얼 옮기기](issues/04-docs-and-nabi.md) | 01 |
| 05 | [방송 시스템 문서 옮기기](issues/05-broadcast-system.md) | 01 |

02–05는 01 뒤에 병렬로 한다. 고치는 파일이 겹치지 않게 나눴고, 공유 파일(`package.json`, lockfile, `globals.css`, `app/_components/ui/`, `components.json`)은 01만 고친다. 라우트 티켓에서 컴포넌트나 토큰이 더 필요해지면 integration branch에서 따로 받는다. 티켓 브랜치는 01이 integration branch에 들어간 뒤 거기서 만든다. 사이트 전체의 전후 비교는 02–05가 다 모인 뒤 integration branch에서 한 번 한다.

## 다루지 않는 것

- 다크 모드, 브랜드 강조색, 웹 폰트. 필요해지면 토큰 위에 더한다.
- 기능 변경. 옮기다 고칠 동작을 찾으면 그 티켓 Comments에 적고 따로 다룬다.
- anatomy kit 복사본(`app/docs/broadcast-system/_components/anatomy/`, `_lib/anatomy/`).
