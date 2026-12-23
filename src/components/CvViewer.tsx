"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, PDFPageProxy, RenderTask } from "pdfjs-dist";
import { useLang } from "@/lib/lang";
import { Tx } from "./Tx";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4;
const STEP = 1.25;
const MAX_PAGE_WIDTH = 900;
/** iOS Safari refuses canvases above roughly 16.7 million pixels. */
const MAX_PIXELS = 16_000_000;

type PageLink = { url: string; left: number; top: number; width: number; height: number };
type Anchor = { fx: number; fy: number; x: number; y: number };

const clamp = (zoom: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));

function CvPage({ page, width, label }: { page: PDFPageProxy; width: number; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rendered = useRef(false);
  const [text, setText] = useState("");
  const [links, setLinks] = useState<PageLink[]>([]);
  const base = page.getViewport({ scale: 1 });

  // Text for screen readers and clickable links, since a canvas offers neither.
  useEffect(() => {
    let live = true;
    const view = page.getViewport({ scale: 1 });
    page
      .getTextContent()
      .then(({ items }) => {
        if (live) setText(items.map((i) => ("str" in i ? i.str + (i.hasEOL ? "\n" : " ") : "")).join(""));
      })
      .catch(() => {});
    page
      .getAnnotations()
      .then((annotations) => {
        if (!live) return;
        setLinks(
          annotations
            .filter((a) => a.subtype === "Link" && a.url)
            .map((a) => {
              const [x1, y1] = view.convertToViewportPoint(a.rect[0], a.rect[1]);
              const [x2, y2] = view.convertToViewportPoint(a.rect[2], a.rect[3]);
              return {
                url: a.url,
                left: (Math.min(x1, x2) / view.width) * 100,
                top: (Math.min(y1, y2) / view.height) * 100,
                width: (Math.abs(x2 - x1) / view.width) * 100,
                height: (Math.abs(y2 - y1) / view.height) * 100,
              };
            }),
        );
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [page]);

  // CSS scales the old bitmap at once; a sharp one replaces it when zooming settles.
  useEffect(() => {
    let task: RenderTask | undefined;
    let live = true;
    const timer = setTimeout(
      () => {
        const one = page.getViewport({ scale: 1 });
        const scale = Math.min(
          (width / one.width) * (window.devicePixelRatio || 1),
          Math.sqrt(MAX_PIXELS / (one.width * one.height)),
        );
        const viewport = page.getViewport({ scale });
        const buffer = document.createElement("canvas");
        buffer.width = Math.floor(viewport.width);
        buffer.height = Math.floor(viewport.height);
        task = page.render({ canvas: buffer, viewport });
        task.promise
          .then(() => {
            const target = canvas.current;
            if (!live || !target) return;
            target.width = buffer.width;
            target.height = buffer.height;
            target.getContext("2d")?.drawImage(buffer, 0, 0);
            rendered.current = true;
            buffer.width = buffer.height = 0;
          })
          .catch((error) => {
            if (live) console.error("CV page failed to render", error);
          });
      },
      rendered.current ? 150 : 0,
    );
    return () => {
      live = false;
      clearTimeout(timer);
      task?.cancel();
    };
  }, [page, width]);

  return (
    <div className="cv-page" style={{ aspectRatio: `${base.width} / ${base.height}` }}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="sr-only" role="group" aria-label={label}>
        {text}
      </div>
      {links.map((l) => (
        <a
          key={`${l.url}-${l.top}`}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          aria-label={l.url}
          style={{ left: `${l.left}%`, top: `${l.top}%`, width: `${l.width}%`, height: `${l.height}%` }}
        />
      ))}
    </div>
  );
}

export function CvViewer({ src }: { src: string }) {
  const bn = useLang() === "bn";
  const stage = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(1);
  const anchor = useRef<Anchor | null>(null);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(0);
  const [pages, setPages] = useState<PDFPageProxy[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    let task: PDFDocumentLoadingTask | undefined;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (!live) return;
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        task = pdfjs.getDocument({ url: src });
        const pdf = await task.promise;
        const all = await Promise.all(
          Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1)),
        );
        if (live) setPages(all);
      } catch (error) {
        if (!live) return;
        console.error("CV failed to load", error);
        setFailed(true);
      }
    })();
    return () => {
      live = false;
      void task?.destroy();
    };
  }, [src]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const style = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      setFit(Math.min(MAX_PAGE_WIDTH, Math.max(0, Math.floor(inner))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /** Zooms while keeping the given screen point (default: centre of the viewer) in place. */
  const zoomTo = useCallback((value: number, x?: number, y?: number) => {
    const next = clamp(value);
    if (!stage.current || !sheet.current || next === zoomRef.current) return;
    const view = stage.current.getBoundingClientRect();
    const rect = sheet.current.getBoundingClientRect();
    const px = x ?? view.left + view.width / 2;
    const py = y ?? view.top + view.height / 2;
    anchor.current = { fx: (px - rect.left) / rect.width, fy: (py - rect.top) / rect.height, x: px, y: py };
    zoomRef.current = next;
    setZoom(next);
  }, []);

  useLayoutEffect(() => {
    const a = anchor.current;
    if (!a || !stage.current || !sheet.current) return;
    anchor.current = null;
    const rect = sheet.current.getBoundingClientRect();
    stage.current.scrollLeft += rect.left + a.fx * rect.width - a.x;
    stage.current.scrollTop += rect.top + a.fy * rect.height - a.y;
  }, [zoom]);

  // Ctrl/⌘ + wheel (also trackpad pinch), touch pinch and mouse drag.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const delta = Math.max(-60, Math.min(60, e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY));
      zoomTo(zoomRef.current * Math.exp(-delta * 0.004), e.clientX, e.clientY);
    };

    let pinch: { distance: number; zoom: number } | null = null;
    const spread = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const onTouchStart = (e: TouchEvent) => {
      pinch = e.touches.length === 2 ? { distance: spread(e.touches) || 1, zoom: zoomRef.current } : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!pinch || e.touches.length !== 2) return;
      if (e.cancelable) e.preventDefault();
      const [a, b] = [e.touches[0], e.touches[1]];
      zoomTo(
        (pinch.zoom * spread(e.touches)) / pinch.distance,
        (a.clientX + b.clientX) / 2,
        (a.clientY + b.clientY) / 2,
      );
    };
    const onTouchEnd = () => {
      pinch = null;
    };

    let drag: { id: number; x: number; y: number; left: number; top: number; moved: boolean } | null = null;
    let suppressClick = false;
    const onPointerDown = (e: PointerEvent) => {
      suppressClick = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      // Leave the scrollbars alone.
      const box = el.getBoundingClientRect();
      if (e.clientX - box.left - el.clientLeft >= el.clientWidth) return;
      if (e.clientY - box.top - el.clientTop >= el.clientHeight) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!(e.buttons & 1)) return endDrag();
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 4) return;
        drag.moved = true;
        el.setPointerCapture(drag.id);
        el.dataset.dragging = "true";
      }
      el.scrollLeft = drag.left - dx;
      el.scrollTop = drag.top - dy;
    };
    const endDrag = () => {
      suppressClick = drag?.moved ?? false;
      drag = null;
      delete el.dataset.dragging;
    };
    // Letting go over a link after dragging must not open it.
    const onClick = (e: MouseEvent) => {
      if (!suppressClick) return;
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("click", onClick, true);
    };
  }, [zoomTo]);

  const ready = pages.length > 0 && fit > 0;
  const width = Math.round(fit * zoom);

  return (
    <section className="cv-viewer" aria-label={bn ? "সিভি ভিউয়ার" : "CV viewer"}>
      <div className="cv-toolbar">
        <div className="cv-zoom" role="group" aria-label={bn ? "জুম" : "Zoom"}>
          <button
            type="button"
            aria-label={bn ? "ছোট করুন" : "Zoom out"}
            disabled={!ready || zoom <= MIN_ZOOM}
            onClick={() => zoomTo(zoom / STEP)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
          <button
            type="button"
            className="cv-zoom-value"
            aria-label={bn ? `জুম ${Math.round(zoom * 100)}%, আগের মাপে ফেরান` : `Zoom ${Math.round(zoom * 100)}%, reset to fit`}
            title={bn ? "আগের মাপে ফেরান" : "Reset to fit"}
            disabled={!ready}
            onClick={() => zoomTo(1)}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            aria-label={bn ? "বড় করুন" : "Zoom in"}
            disabled={!ready || zoom >= MAX_ZOOM}
            onClick={() => zoomTo(zoom * STEP)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M5 12h14M12 5v14" />
            </svg>
          </button>
        </div>
        <a className="button primary" href={src} download="Sujoy-Karmakar-CV.pdf">
          <Tx en="Download" bn="ডাউনলোড" />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
          </svg>
        </a>
      </div>
      <div
        ref={stage}
        className="cv-stage"
        role="region"
        tabIndex={0}
        aria-label={bn ? "সিভির পাতা" : "CV pages"}
        aria-busy={!ready && !failed}
        onKeyDown={(e) => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if (e.key === "+" || e.key === "=") zoomTo(zoom * STEP);
          else if (e.key === "-") zoomTo(zoom / STEP);
          else if (e.key === "0") zoomTo(1);
          else return;
          e.preventDefault();
        }}
      >
        {!ready && (
          <p className="cv-status" role="status">
            {failed ? (
              <Tx
                en="The preview could not be loaded. You can still download the PDF above."
                bn="সিভিটা এখানে দেখানো গেল না। উপরের বোতাম থেকে পিডিএফ নামিয়ে নিতে পারেন।"
              />
            ) : (
              <Tx en="Loading CV…" bn="সিভি লোড হচ্ছে…" />
            )}
          </p>
        )}
        <div ref={sheet} className="cv-sheet" style={{ width: width || undefined }}>
          {ready &&
            pages.map((page, i) => (
              <CvPage
                key={page.pageNumber}
                page={page}
                width={width}
                label={bn ? `পাতা ${i + 1} / ${pages.length}` : `Page ${i + 1} of ${pages.length}`}
              />
            ))}
        </div>
      </div>
      <noscript>
        <p>
          <a href={src}>Open the CV (PDF)</a>
        </p>
      </noscript>
    </section>
  );
}
