"use client";

import * as React from "react";

import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/app/_components/ui/dialog";

import type { Spot, ViewKey } from "../_lib/device-figure";
import type { FigureSvgs } from "../_lib/device-figure-files";
import { OPEN_DEVICE_FIGURE } from "../_lib/device-figure-ids";
import type { Plugged } from "../_lib/device-figures";

export interface DialogSpot extends Spot {
  plugged: Plugged[];
}
export interface DialogView {
  key: ViewKey;
  width: number;
  height: number;
  label: string;
  spots: DialogSpot[];
}
export interface DialogFigure {
  id: string;
  model: string;
  caption: string;
  /** 그림 파일 주소. dialog가 이 장비를 열 때 받는다 */
  src: string;
  views: DialogView[];
}

/** 그림 파일을 받은 상태. 주소마다 하나다 */
type Art = { state: "loading" } | { state: "ready"; svgs: FigureSvgs } | { state: "failed" };

const VIEW_LABEL: Record<ViewKey, string> = { front: "앞", back: "뒤" };

const spotOf = (target: EventTarget | null) => (target instanceof Element ? (target.closest("[data-spot]")?.getAttribute("data-spot") ?? null) : null);

/**
 * 장비 생김새 dialog. 앞·뒤 그림을 버튼으로 넘기고, 그림 속 단자·구역이나 아래 이름 목록을 누르면
 * 그 자리가 켜지고 이름이 보인다. 움직임은 없다.
 *
 * 그림 SVG는 페이지에 싣지 않고 처음 열 때 받는다. 이름 목록은 받는 동안에도 보인다.
 *
 * 겉 판과 닫기 단추는 사이트의 `Dialog`다. 그 안(`.iso` 아래)은 anatomy 시각 언어라 그대로 둔다.
 * 열면 초점은 겉 판에 두고, 닫으면 연 단추로 돌아간다.
 */
export function DeviceFigureDialog({ figures }: { figures: DialogFigure[] }) {
  const popup = React.useRef<HTMLDivElement | null>(null);
  const stage = React.useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = React.useState(false);
  // 닫은 뒤에도 남겨 둔다. 닫히는 동안 내용이 비지 않게 한다
  const [id, setId] = React.useState<string | null>(null);
  const [viewKey, setViewKey] = React.useState<ViewKey>("front");
  const [picked, setPicked] = React.useState<string | null>(null);
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [large, setLarge] = React.useState(false);
  const [arts, setArts] = React.useState<Record<string, Art>>({});
  const requested = React.useRef(new Set<string>());

  const figure = figures.find((entry) => entry.id === id) ?? null;
  const view = figure?.views.find((entry) => entry.key === viewKey) ?? figure?.views[0] ?? null;
  const active = hovered ?? picked;
  const activeSpot = view?.spots.find((spot) => spot.name === active) ?? null;
  const art = figure ? arts[figure.src] : undefined;
  const svg = art?.state === "ready" && view ? (art.svgs[view.key] ?? null) : null;

  // 연 장비의 그림을 받는다. 받은 것은 다시 받지 않고, 못 받았으면 다음에 열 때 다시 받는다
  const load = React.useCallback((src: string) => {
    if (requested.current.has(src)) return;
    requested.current.add(src);
    setArts((current) => ({ ...current, [src]: { state: "loading" } }));
    fetch(src)
      .then((response) => {
        if (!response.ok) throw new Error(`${response.status} ${src}`);
        return response.json() as Promise<FigureSvgs>;
      })
      .then((svgs) => setArts((current) => ({ ...current, [src]: { state: "ready", svgs } })))
      .catch(() => {
        requested.current.delete(src);
        setArts((current) => ({ ...current, [src]: { state: "failed" } }));
      });
  }, []);

  React.useEffect(() => {
    const openFigure = (event: Event) => {
      const wanted = (event as CustomEvent<string>).detail;
      const entry = figures.find((candidate) => candidate.id === wanted);
      if (!entry) return;
      load(entry.src);
      setId(wanted);
      setViewKey("front");
      setPicked(null);
      setHovered(null);
      setLarge(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_DEVICE_FIGURE, openFigure);
    return () => window.removeEventListener(OPEN_DEVICE_FIGURE, openFigure);
  }, [figures, load]);

  // 켜진 이름의 부품만 밝힌다. 그림은 서버가 만든 SVG라 속성으로 켠다
  React.useEffect(() => {
    const root = stage.current;
    if (!root) return;
    for (const part of root.querySelectorAll<SVGGElement>("[data-spot]")) {
      const on = active !== null && part.getAttribute("data-spot") === active;
      part.toggleAttribute("data-on", on);
      for (const solid of part.querySelectorAll(".iso-solid")) solid.toggleAttribute("data-lit", on);
    }
  }, [active, view, svg]);

  // 고른 자리가 옆으로 밀려 안 보이면(휴대폰, 크게 보기) 그림을 그쪽으로 민다
  React.useEffect(() => {
    const root = stage.current;
    if (!root || picked === null || root.scrollWidth <= root.clientWidth) return;
    const part = [...root.querySelectorAll<SVGGElement>("[data-spot]")].find((entry) => entry.getAttribute("data-spot") === picked);
    if (!part) return;
    const [box, frame] = [part.getBoundingClientRect(), root.getBoundingClientRect()];
    if (box.left >= frame.left && box.right <= frame.right) return;
    root.scrollLeft += box.left + box.width / 2 - (frame.left + frame.width / 2);
  }, [picked, view, large, svg]);

  const show = (key: ViewKey) => {
    setViewKey(key);
    setPicked(null);
    setHovered(null);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        ref={popup}
        initialFocus={popup}
        aria-label={figure ? `${figure.id} 생김새` : "장비 생김새"}
        showCloseButton={false}
        className="max-h-[calc(100dvh-24px)] w-[min(1040px,calc(100vw-24px))] max-w-none gap-0 overflow-auto p-0 sm:max-w-none max-sm:h-dvh max-sm:max-h-dvh max-sm:w-screen max-sm:rounded-none"
      >
        {figure && view ? (
          <>
            <header className="flex items-center justify-between gap-3 px-[18px] pt-4 max-sm:px-3 max-sm:pt-3">
              {/* 제목은 `DialogTitle`이 아니다. 그러면 Base UI가 `aria-labelledby`로 이 줄을 이름으로 삼아
                  위의 `aria-label`("○○ 생김새")을 덮는다 */}
              <p className="text-base font-semibold">
                {figure.id} <span className="ml-1.5 font-mono text-xs font-normal text-muted-foreground">{figure.model}</span>
              </p>
              <DialogClose render={<Button variant="outline" />}>닫기</DialogClose>
            </header>

            <div className="iso device-body">
              <div className="device-bar">
                <div className="device-tabs" role="tablist" aria-label="보는 방향">
                  {figure.views.map((entry) => (
                    <button key={entry.key} type="button" role="tab" className="device-tab" aria-selected={entry.key === view.key} onClick={() => show(entry.key)}>
                      {VIEW_LABEL[entry.key]}
                    </button>
                  ))}
                </div>
                <button type="button" className="device-zoom" aria-pressed={large} onClick={() => setLarge((value) => !value)}>
                  {large ? "맞춰 보기" : "크게 보기"}
                </button>
              </div>

              <div className="iso-plate device-plate">
                <div className="iso-plate-corners" aria-hidden="true">
                  <span className="iso-plate-corner" data-corner="fig">
                    {VIEW_LABEL[view.key]}
                  </span>
                  <span className="iso-plate-corner" data-corner="title">
                    {figure.model}
                  </span>
                  <span className="iso-plate-corner" data-corner="readout">
                    {active ?? "눌러서 이름 보기"}
                  </span>
                </div>
                <div ref={stage} className="device-stage" data-large={large ? "" : undefined} aria-busy={art?.state === "loading"}>
                  <svg
                    className="iso-svg"
                    viewBox={`0 0 ${view.width} ${view.height}`}
                    role="img"
                    aria-label={view.label}
                    focusable="false"
                    onClick={(event) => {
                      const name = spotOf(event.target);
                      setPicked((current) => (name === current ? null : name));
                    }}
                    onPointerOver={(event) => event.pointerType === "mouse" && setHovered(spotOf(event.target))}
                    onPointerLeave={() => setHovered(null)}
                  >
                    {svg !== null ? <g key={`${figure.id}-${view.key}`} dangerouslySetInnerHTML={{ __html: svg }} /> : null}
                  </svg>
                </div>
              </div>

              <p className="device-active" aria-live="polite">
                {activeSpot ? (
                  <>
                    <span className="device-name">{activeSpot.name}</span>
                    {activeSpot.note ? <span className="device-note"> {activeSpot.note}</span> : null}
                  </>
                ) : art?.state === "failed" ? (
                  <span className="device-note">그림을 받지 못했다. 닫았다가 다시 열어 본다. 아래 이름 목록은 볼 수 있다.</span>
                ) : svg === null ? (
                  <span className="device-note">그림을 받는 중이다.</span>
                ) : (
                  <span className="device-note">그림이나 아래 이름을 누르면 그 자리가 켜진다.</span>
                )}
              </p>

              <ul className="device-spots">
                {view.spots.map((spot) => (
                  <li key={spot.name}>
                    <button type="button" className="device-spot" aria-pressed={spot.name === picked} onClick={() => setPicked((current) => (current === spot.name ? null : spot.name))}>
                      <span className="device-name">{spot.name}</span>
                      {spot.plugged.map((entry) => (
                        <span key={`${entry.direction}-${entry.other}`} className="device-plugged">
                          {entry.direction === "in" ? "들어옴" : "나감"}: {entry.other}
                        </span>
                      ))}
                    </button>
                  </li>
                ))}
              </ul>

              <p className="device-caption">{figure.caption}</p>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
