"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { ProjectImage } from "@/data/projects";
import { Tx } from "./Tx";
import { useLang } from "@/lib/lang";
import { EASE, painted, reduced } from "@/lib/motion";
import { layoutColumns, layoutRows } from "@/lib/rows";

type Box = { left: number; top: number; width: number };

/** The part of the viewer's image element the picture really covers (`object-fit: contain` leaves margins). */
function pictureBox(element: DOMRect, ratio: number): Box {
  const width = Math.min(element.width, element.height * ratio);
  return {
    left: element.left + (element.width - width) / 2,
    top: element.top + (element.height - width / ratio) / 2,
    width,
  };
}

/** Transform (origin: top left) that makes a picture resting at `rest` inside `element` appear at `target`. */
function placeAt(target: Box, rest: Box, element: DOMRect) {
  const scale = target.width / rest.width;
  const x = target.left - element.left - (rest.left - element.left) * scale;
  const y = target.top - element.top - (rest.top - element.top) * scale;
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

type GalleryProject = {
  title: string;
  images: Pick<ProjectImage, "src" | "caption" | "width" | "height">[];
};

export function Gallery({
  project: p,
  compact = false,
  wideColumns = 4,
}: {
  project: GalleryProject;
  compact?: boolean;
  wideColumns?: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bn = useLang() === "bn";
  const previousZoom = useRef(1);
  /** The point on screen that stays in place while the zoom changes; the middle of the viewer when there is none. */
  const focus = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const canvas = useRef<HTMLDivElement>(null);
  /** A finger on the picture: where it landed, and its latest place and speed (px/ms). `sideways` is unknown until it moves. */
  const swipe = useRef<{ x: number; y: number; sideways: boolean | null; dx: number; at: number; speed: number } | null>(null);
  /** The strip of pictures gliding to its place after a swipe; `finish` takes it there at once. */
  const glide = useRef<{ animation: Animation; finish: () => void } | null>(null);
  const drag = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  /** Place in an endless strip that repeats the pictures, so the last one is followed by the first. */
  const [position, setPosition] = useState(0);
  const indexAt = (place: number) => ((place % p.images.length) + p.images.length) % p.images.length;
  const selected = indexAt(position);
  /** On touch screens the neighbouring pictures wait on both sides, ready to be dragged in. */
  const [touch, setTouch] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [open, setOpen] = useState(false);
  /** The picture being replaced and the direction of travel, while both are on screen. */
  const [leaving, setLeaving] = useState<{ position: number; step: number } | null>(null);
  const wanted = useRef(0);
  const closing = useRef(false);
  const current = p.images[selected];
  const ratios = useMemo(
    () => p.images.map((i) => (i.width ?? 1440) / (i.height ?? 1000)),
    [p.images],
  );
  const gap = compact ? { wide: 6, narrow: 4 } : { wide: 16, narrow: 10 };
  const layouts = useMemo(
    () => ({
      wide: layoutRows(ratios, { width: 1100, gap: 16, target: 400, tallTarget: 650, maxHeight: 1500, maxPerRow: 4, tallMinWidth: 665 }),
      narrow: layoutRows(ratios, { width: 350, gap: 10, target: 300, tallTarget: 700, maxHeight: 1800, maxPerRow: 2, tallMinWidth: 350 }),
    }),
    [ratios],
  );
  /** On wide screens a lone phone screenshot stands beside a desktop one at equal height; in a column it would tower over the rest. */
  const pair = useMemo(() => {
    const phones = p.images.flatMap((i, index) => ((i.width ?? 1440) <= 600 ? [index] : []));
    const desktop = ratios.findIndex((ratio) => ratio > 1.2);
    return phones.length === 1 && desktop >= 0 ? [desktop, phones[0]] : [];
  }, [p.images, ratios]);
  const columns = useMemo(() => {
    const rest = ratios.flatMap((_, index) => (pair.includes(index) ? [] : [index]));
    return {
      wide: layoutColumns(rest.map((index) => ratios[index]), wideColumns, gap.wide).map((col) => ({
        ...col,
        items: col.items.map((n) => rest[n]),
      })),
      narrow: layoutColumns(ratios, Math.min(2, wideColumns), gap.narrow),
    };
  }, [ratios, pair, wideColumns, gap.wide, gap.narrow]);
  const open_ = (index: number) => {
    wanted.current = index;
    closing.current = false;
    setPosition(index);
    setTouch(window.matchMedia("(any-pointer: coarse)").matches);
    setLeaving(null);
    setZoom(1);
    setOpen(true);
    dialog.current?.showModal();
  };
  /** The visible thumbnail of an image (the wide and narrow layouts are both in the page). */
  const thumbnail = (index: number) =>
    [...(dialog.current?.parentElement?.querySelectorAll<HTMLElement>(`.gallery-zoom[data-index="${index}"]`) ?? [])].find(
      (button) => button.offsetWidth > 0,
    );
  const picture = () => stage.current?.querySelector<HTMLImageElement>("img[data-current]");

  // Opening: the picture grows out of its thumbnail.
  useLayoutEffect(() => {
    const image = picture();
    const thumb = thumbnail(selected);
    if (!open || !image || !thumb || reduced()) return;
    let stopped = false;
    let flight: Animation | undefined;
    const viewer = dialog.current!;
    image.style.visibility = "hidden";
    viewer.dataset.moving = "";
    const land = () => {
      image.style.visibility = "";
      thumb.style.visibility = "";
      delete viewer.dataset.moving;
    };
    void painted(image, 200).then(() => {
      if (stopped) return;
      const element = image.getBoundingClientRect();
      const rest = pictureBox(element, ratios[selected]);
      image.style.visibility = "";
      thumb.style.visibility = "hidden";
      flight = image.animate(
        [{ transform: placeAt(thumb.getBoundingClientRect(), rest, element) }, { transform: "none" }],
        { duration: 480, easing: EASE },
      );
      flight.finished.then(land, () => {});
    });
    return () => {
      stopped = true;
      flight?.cancel();
      land();
    };
    // Only when the viewer opens: moving between pictures has its own animation.
  }, [open]);

  const stopGlide = () => {
    glide.current?.animation.cancel();
    glide.current = null;
    if (canvas.current) canvas.current.style.transform = "";
  };
  // The picture that was swiped in is now the current one, so the strip starts from the middle again.
  useLayoutEffect(stopGlide, [position, open]);

  /** Lets go of the strip at `dx`: on to the next picture (`step` 1), the previous one (-1), or back to this one (0). */
  const release = (dx: number, step: number, speed: number) => {
    const strip = canvas.current;
    if (!strip || !stage.current) return;
    const target = -step * stage.current.clientWidth;
    // Carry on at about the speed of the finger.
    const time = Math.min(320, Math.max(140, (Math.abs(target - dx) / Math.max(Math.abs(speed), 0.1)) * 2));
    const animation = strip.animate([{ transform: `translateX(${dx}px)` }, { transform: `translateX(${target}px)` }], {
      duration: reduced() ? 0 : time,
      easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      fill: "forwards",
    });
    const finish = () => {
      if (glide.current?.animation !== animation) return;
      if (!step) return stopGlide();
      wanted.current = position + step;
      setLeaving(null);
      setPosition(position + step);
    };
    glide.current = { animation, finish };
    animation.finished.then(finish, () => {});
  };

  /** Closing: the picture shrinks back into its thumbnail, wherever the visitor has moved to since. */
  const close = async () => {
    const viewer = dialog.current;
    if (!viewer?.open || closing.current) return;
    stopGlide();
    const image = picture();
    const thumb = thumbnail(selected);
    if (!image || !thumb || reduced()) return viewer.close();
    closing.current = true;
    const from = pictureBox(image.getBoundingClientRect(), ratios[selected]);
    image.getAnimations().forEach((animation) => animation.cancel());
    viewer.dataset.moving = "";
    viewer.dataset.closing = "";
    // Pictures further down may still be waiting for their entrance; the page behind must be ready to be seen.
    viewer.parentElement?.querySelectorAll('.gallery-zoom[data-rise="wait"]').forEach((item) => item.removeAttribute("data-rise"));
    const seen = thumb.getBoundingClientRect();
    const middle = (seen.top + seen.bottom) / 2;
    if (middle < 80 || middle > innerHeight - 40) thumb.scrollIntoView({ block: "center", behavior: "instant" });
    thumb.style.visibility = "hidden";
    const element = image.getBoundingClientRect();
    const rest = pictureBox(element, ratios[selected]);
    const flight = image.animate(
      [{ transform: placeAt(from, rest, element) }, { transform: placeAt(thumb.getBoundingClientRect(), rest, element) }],
      { duration: 400, easing: EASE, fill: "forwards" },
    );
    await flight.finished.catch(() => {});
    thumb.style.visibility = "";
    if (!closing.current) return; // the browser closed it first
    viewer.close();
    thumb.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    // Lock the page itself (a scroll container on the body would unpin the sticky header) and keep the scrollbar's width.
    const root = document.documentElement;
    const { overflow } = root.style;
    const { paddingRight } = document.body.style;
    // Browsers that know `scrollbar-gutter` (globals.css) keep the space themselves.
    if (!CSS.supports("scrollbar-gutter: stable")) document.body.style.paddingRight = `${innerWidth - root.clientWidth}px`;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;

      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const viewport = stage.current;
    if (!viewport) return;
    // React's onWheel is passive, so a native non-passive listener is needed to stop page scroll.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
      const delta = Math.max(-100, Math.min(100, event.deltaY * unit));
      focus.current = { x: event.clientX, y: event.clientY };
      setZoom((value) =>
        Math.min(8, Math.max(1, Math.round(value * Math.exp(-delta * 0.0025) * 100) / 100)),
      );
    };
    // Two fingers zoom the picture around the point between them.
    let pinch: { distance: number; zoom: number } | null = null;
    const spread = ([a, b]: Touch[]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
    const onTouchStart = (event: TouchEvent) => {
      const free = event.touches.length === 2 && dialog.current?.dataset.moving === undefined;
      pinch = free ? { distance: spread([...event.touches]), zoom: previousZoom.current } : null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length < 2) return;
      if (event.cancelable) event.preventDefault();
      if (!pinch) return;
      const [a, b] = event.touches;
      const value = (pinch.zoom * spread([a, b])) / pinch.distance;
      focus.current = { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
      setZoom(Math.min(8, Math.max(1, Math.round(value * 100) / 100)));
    };
    const onTouchEnd = () => {
      // Almost back at full view: go all the way, so that swiping works again.
      if (pinch) setZoom((value) => (value < 1.1 ? 1 : value));
      pinch = null;
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: false });
    viewport.addEventListener("touchend", onTouchEnd);
    viewport.addEventListener("touchcancel", onTouchEnd);
    return () => {
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [open]);

  useLayoutEffect(() => {
    const viewport = stage.current;
    if (viewport && zoom === 1) viewport.scrollTo(0, 0);
    else if (viewport) {
      const factor = zoom / previousZoom.current;
      const box = viewport.getBoundingClientRect();
      const x = focus.current ? focus.current.x - box.left : viewport.clientWidth / 2;
      const y = focus.current ? focus.current.y - box.top : viewport.clientHeight / 2;
      const edge = parseFloat(getComputedStyle(viewport).paddingLeft); // does not grow with the picture
      viewport.scrollLeft = (viewport.scrollLeft + x - edge) * factor - x + edge;
      viewport.scrollTop = (viewport.scrollTop + y) * factor - y;
    }
    focus.current = null;
    previousZoom.current = zoom;
  }, [zoom]);

  if (!current) return null;
  const beside = touch && zoom === 1 && p.images.length > 1 ? [position - 1, position + 1] : [];
  const shown = [...new Set([...beside, position, ...(leaving ? [leaving.position] : [])])].sort((a, b) => a - b);
  const changeZoom = (amount: number) => {
    focus.current = null;
    setZoom((value) => Math.min(8, Math.max(1, value + amount)));
  };
  const move = (step: number) => {
    if (p.images.length < 2 || closing.current) return;
    const place = wanted.current + step;
    wanted.current = place;
    // Keep the current picture until the next one can be painted, so there is never a blank moment in between.
    const next = new window.Image();
    next.src = p.images[indexAt(place)].src;
    void painted(next, 400).then(() => {
      if (wanted.current !== place || closing.current || !dialog.current?.open) return;
      setLeaving(zoom === 1 && !reduced() ? { position, step } : null);
      setPosition(place);
      setZoom(1);
      stage.current?.scrollTo(0, 0);
    });
  };

  const tile = (index: number) => {
    const image = p.images[index];
    return (
      <button
        key={image.src}
        className="gallery-zoom"
        data-index={index}
        aria-label={`Enlarge ${p.title}: ${image.caption}`}
        onClick={() => open_(index)}
      >
        <Image
          src={image.src}
          alt={`${p.title}: ${image.caption}`}
          width={image.width ?? 1440}
          height={image.height ?? 1000}
          sizes="(min-width: 720px) 275px, 50vw"
        />
      </button>
    );
  };

  return (
    <>
      {(["wide", "narrow"] as const).map((mode) =>
        compact ? (
          <div className={`gallery gallery-${mode} gallery-compact`} key={mode} style={{ gap: gap[mode] }}>
            {mode === "wide" && pair.length > 0 && (
              <div className="gallery-pair" style={{ gap: gap.wide }}>
                {pair.map((index) => (
                  <div key={index} style={{ flex: `${ratios[index]} 1 0`, minWidth: 0 }}>
                    {tile(index)}
                  </div>
                ))}
              </div>
            )}
            <div className="gallery-cols" style={{ gap: gap[mode] }}>
              {columns[mode].map((col) => (
                <div className="gallery-col" style={{ gap: gap[mode], width: col.width }} key={col.items.join("-")}>
                  {col.items.map(tile)}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={`gallery gallery-${mode}`} key={mode}>
            {layouts[mode].map((row) => (
              <div
                className="gallery-row"
                style={{ maxWidth: row.max }}
                key={row.items.join("-")}
              >
                {row.items.map((index) => {
                  const image = p.images[index];
                  return (
                    <figure key={image.src} style={{ flexGrow: Math.round(ratios[index] * 1000) }}>
                      <button
                        className="gallery-zoom"
                      data-index={index}
                        aria-label={`Enlarge ${p.title}: ${image.caption}`}
                        onClick={() => open_(index)}
                      >
                        <Image
                          src={image.src}
                          alt={`${p.title}: ${image.caption}`}
                          width={image.width ?? 1440}
                          height={image.height ?? 1000}
                          sizes="(min-width: 720px) 1100px, 100vw"
                        />
                      </button>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        ),
      )}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${p.title} enlarged image`}
        onCancel={(event) => {
          event.preventDefault();
          void close();
        }}
        onClose={() => {
          closing.current = false;
          delete dialog.current?.dataset.moving;
          delete dialog.current?.dataset.closing;
          setOpen(false);
          setLeaving(null);
          setZoom(1);
          drag.current = null;
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) void close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
          if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            changeZoom(0.5);
          }
          if (event.key === "-") {
            event.preventDefault();
            changeZoom(-0.5);
          }
          if (event.key === "0") {
            event.preventDefault();
            setZoom(1);
          }
        }}
      >
        <div className="lightbox-toolbar">
          <a href={current.src} target="_blank" rel="noopener noreferrer">
            <Tx en="Open original ↗" bn="আসল ছবি ↗" />
          </a>
          <button
            autoFocus
            className="lightbox-close"
            onClick={() => void close()}
            aria-label={bn ? "বড় ছবি বন্ধ করুন" : "Close enlarged image"}
          >
            <Tx en="Close ×" bn="বন্ধ করুন ×" />
          </button>
        </div>
        <div
          ref={stage}
          className="lightbox-stage"
          data-zoomed={zoom > 1}
          onDoubleClick={(event) => {
            focus.current = { x: event.clientX, y: event.clientY };
            setZoom((value) => (value === 1 ? 2 : 1));
          }}
          onClick={(event) => {
            if (dragged.current) {
              dragged.current = false;
              return;
            }
            // Clicking the empty backdrop area around the picture closes the lightbox.
            const img = event.target instanceof HTMLImageElement ? event.target : null;
            if (img && img.naturalWidth) {
              const box = img.getBoundingClientRect();
              const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
              const w = img.naturalWidth * scale;
              const h = img.naturalHeight * scale;
              const left = box.left + (box.width - w) / 2;
              const top = box.top + (box.height - h) / 2;
              if (
                event.clientX >= left &&
                event.clientX <= left + w &&
                event.clientY >= top &&
                event.clientY <= top + h
              )
                return;
            }
            void close();
          }}
          onTouchStart={(event) => {
            const held = swipe.current;
            swipe.current = null;
            if (event.touches.length > 1) {
              if (held?.sideways) release(held.dx, 0, 0);
              return;
            }
            if (zoom > 1 || p.images.length < 2 || closing.current || dialog.current?.dataset.moving !== undefined) return;
            // A quick second swipe does not wait for the first to come to rest.
            if (glide.current) flushSync(glide.current.finish);
            const { clientX: x, clientY: y } = event.touches[0];
            swipe.current = { x, y, sideways: null, dx: 0, at: event.timeStamp, speed: 0 };
          }}
          onTouchMove={(event) => {
            const held = swipe.current;
            if (!held || !canvas.current) return;
            const { clientX, clientY } = event.touches[0];
            if (held.sideways === null) {
              const [x, y] = [Math.abs(clientX - held.x), Math.abs(clientY - held.y)];
              if (Math.max(x, y) < 6) return;
              held.sideways = x > y;
              held.x = clientX; // start from here, so the picture does not jump
              setLeaving(null);
            }
            if (!held.sideways) return;
            dragged.current = true;
            const dx = clientX - held.x;
            const elapsed = Math.max(1, event.timeStamp - held.at);
            held.speed = held.speed * 0.4 + ((dx - held.dx) / elapsed) * 0.6;
            held.dx = dx;
            held.at = event.timeStamp;
            canvas.current.style.transform = `translateX(${dx}px)`;
          }}
          onTouchEnd={(event) => {
            const held = swipe.current;
            swipe.current = null;
            if (!held?.sideways) return;
            // Holding still before letting go is not a flick.
            const speed = event.timeStamp - held.at > 80 ? 0 : held.speed;
            const flick = Math.abs(speed) > 0.3 && Math.abs(held.dx) > 12;
            const far = Math.abs(held.dx) > event.currentTarget.clientWidth * 0.25;
            const goes = flick ? Math.sign(speed) === Math.sign(held.dx) : far;
            release(held.dx, goes ? -Math.sign(held.dx) : 0, speed);
          }}
          onTouchCancel={() => {
            const held = swipe.current;
            swipe.current = null;
            if (held?.sideways) release(held.dx, 0, 0);
          }}
          onPointerDown={(event) => {
            dragged.current = false;
            if (
              zoom <= 1 ||
              event.pointerType !== "mouse" ||
              event.button !== 0
            )
              return;
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              left: event.currentTarget.scrollLeft,
              top: event.currentTarget.scrollTop,
            };
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            if (Math.hypot(event.clientX - drag.current.x, event.clientY - drag.current.y) > 4) {
              dragged.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
            }
            event.currentTarget.scrollLeft =
              drag.current.left - (event.clientX - drag.current.x);
            event.currentTarget.scrollTop =
              drag.current.top - (event.clientY - drag.current.y);
          }}
          onPointerUp={(event) => {
            drag.current = null;
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              event.currentTarget.releasePointerCapture(event.pointerId);
          }}
          onPointerLeave={() => {
            // Before capture starts, leaving the image cancels a pending drag.
            if (!dragged.current) drag.current = null;
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
        >
          <div
            ref={canvas}
            className="lightbox-canvas"
            style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
          >
            {open &&
              shown.map((place) => {
                const now = place === position;
                const step = leaving?.position === place ? leaving.step : undefined;
                return (
                  <img
                    key={place}
                    data-current={now ? "" : undefined}
                    data-arriving={now ? leaving?.step : undefined}
                    data-leaving={now ? undefined : step}
                    data-side={now || step ? undefined : place - position}
                    src={p.images[indexAt(place)].src}
                    alt={now ? current.caption : ""}
                    aria-hidden={now ? undefined : true}
                    draggable={false}
                    onAnimationEnd={now ? () => setLeaving(null) : undefined}
                  />
                );
              })}
          </div>
        </div>
        <div className="lightbox-bottom">
          <button
            type="button"
            aria-label={bn ? "আগের ছবি" : "Previous image"}
            onClick={() => move(-1)}
            disabled={p.images.length < 2}
          >
            ← <span><Tx en="Previous" bn="আগের" /></span>
          </button>
          <div className="zoom-controls" role="group" aria-label={bn ? "জুম" : "Image zoom controls"}>
            <button
              type="button"
              aria-label={bn ? "ছোট করুন" : "Zoom out"}
              onClick={() => changeZoom(-0.5)}
              disabled={zoom <= 1}
            >
              −
            </button>
            <button
              type="button"
              aria-label={bn ? "আগের মাপে ফেরান" : "Reset zoom"}
              title={bn ? "আগের মাপে ফেরান" : "Reset zoom"}
              onClick={() => setZoom(1)}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              aria-label={bn ? "বড় করুন" : "Zoom in"}
              onClick={() => changeZoom(0.5)}
              disabled={zoom >= 8}
            >
              +
            </button>
          </div>
          <button
            type="button"
            aria-label={bn ? "পরের ছবি" : "Next image"}
            onClick={() => move(1)}
            disabled={p.images.length < 2}
          >
            <span><Tx en="Next" bn="পরের" /></span> →
          </button>
        </div>
        <span className="sr-only" aria-live="polite">
          {current.caption}
        </span>
      </dialog>
    </>
  );
}
