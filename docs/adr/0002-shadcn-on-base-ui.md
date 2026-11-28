# shadcn/ui는 Base UI 위에서 쓰고, 생성 컴포넌트는 `app/_components/ui`에 손대지 않고 둔다

디자인 시스템의 컴포넌트로 shadcn/ui를 들이되 primitive는 Radix가 아니라 Base UI(`@base-ui/react`)를 고른다. Radix는 유지보수가 멈췄으니, 앞으로 오래 쓸 기반을 거기에 올리지 않는다.

shadcn CLI가 만드는 컴포넌트는 `app/_components/ui/`에, `cn` 같은 도우미는 `app/_lib/utils.ts`에 둔다(`components.json`의 alias). 프로젝트 구조 규칙은 "두 번째 라우트가 쓰게 될 때 공통 조상으로 올린다"지만, shadcn 컴포넌트는 처음부터 모든 라우트가 함께 쓰려고 들이는 것이라 예외로 처음부터 `app/_components`에 둔다. 루트의 `components/`·`lib/`(shadcn 기본값)는 루트 표와 `src/` 없는 구조를 어기므로 쓰지 않는다.

생성된 파일은 고치지 않는다. CLI로 다시 받아 덮어쓸 수 있어야 업데이트를 따라갈 수 있다. 모양을 바꾸려면 토큰(`globals.css`)을 고치거나, 감싸는 컴포넌트를 라우트의 `_components`에 만든다.

## Considered Options

- **shadcn/ui + Radix** — 자료와 예제가 가장 많지만 유지보수가 멈춘 primitive에 기대게 된다.
- **shadcn 기본 경로(루트 `components/ui`, `lib/utils`)** — CLI 기본값 그대로라 편하지만 프로젝트 구조 규칙과 CI의 `Repository structure` step을 어긴다.
- **생성 컴포넌트를 직접 고쳐 쓰기** — 당장은 빠르지만 CLI 업데이트를 받을 때마다 손으로 병합해야 한다.
