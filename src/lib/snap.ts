/**
 * The Thanos snap: half of the page turns to dust. Nodes are only hidden, never removed, so React
 * stays in control, the layout doesn't jump and everything can be brought back.
 */

/** Elements that vanish as a whole. Anything else is walked until we reach one of these or a leaf. */
const UNIT = ".card, .spotlight-card, h1, h2, h3, h4, p, li, img, picture, figure, a, button, input, label";
const SKIP = 'script, style, br, [aria-hidden="true"]:not(.marquee-track)';

const DURATION = 1500;
const STAGGER = 1100;
const MAX_PARTICLES = 4500;

type Grain = { x: number; y: number; vx: number; vy: number; s: number; c: string; born: number; life: number };

function collect(el: Element, out: HTMLElement[]) {
  if (!(el instanceof HTMLElement) || el.matches(SKIP)) return;
  const { display, visibility } = getComputedStyle(el);
  if (display === "none" || visibility === "hidden") return;
  if (el.matches(UNIT) || !el.children.length) {
    const r = el.getBoundingClientRect();
    if (r.width > 1 && r.height > 1) out.push(el);
    return;
  }
  for (const child of el.children) collect(child, out);
}

/** Dust takes its colours from the element: sampled pixels for images, text and fill colours otherwise. */
function palette(el: HTMLElement): string[] {
  const img = el instanceof HTMLImageElement ? el : el.querySelector("img");
  if (img?.complete && img.naturalWidth) {
    const c = document.createElement("canvas");
    c.width = c.height = 8;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (ctx) {
      try {
        ctx.drawImage(img, 0, 0, 8, 8);
        const { data } = ctx.getImageData(0, 0, 8, 8);
        return Array.from({ length: 64 }, (_, i) => `rgb(${data[i * 4]},${data[i * 4 + 1]},${data[i * 4 + 2]})`);
      } catch {
        // Unreadable pixels: fall through to the CSS colours.
      }
    }
  }
  const { color, backgroundColor } = getComputedStyle(el);
  return backgroundColor === "rgba(0, 0, 0, 0)" ? [color] : [color, backgroundColor];
}

function dust(targets: { el: HTMLElement; delay: number }[]) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !targets.length) return () => {};
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.className = "egg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);

  const boxes = targets.map(({ el, delay }) => {
    const r = el.getBoundingClientRect();
    const left = Math.max(r.left, 0);
    const top = Math.max(r.top, 0);
    const width = Math.max(Math.min(r.right, innerWidth) - left, 0);
    const height = Math.max(Math.min(r.bottom, innerHeight) - top, 0);
    return { el, delay, left, top, width, height, area: width * height };
  });
  const total = boxes.reduce((sum, b) => sum + b.area, 0) || 1;
  const budget = Math.min(MAX_PARTICLES, innerWidth * 4);

  const grains: Grain[] = boxes.flatMap((b) => {
    const colors = palette(b.el);
    const count = Math.min(700, Math.max(24, Math.round((b.area / total) * budget)));
    return Array.from({ length: count }, () => {
      const across = Math.random();
      return {
        x: b.left + across * b.width,
        y: b.top + Math.random() * b.height,
        vx: 20 + Math.random() * 110,
        vy: -15 - Math.random() * 75,
        s: 1 + Math.random() * 2.2,
        c: colors[Math.floor(Math.random() * colors.length)],
        // Grains lift off as the left-to-right dissolve reaches them.
        born: b.delay + across * DURATION * 0.65 + Math.random() * 150,
        life: 700 + Math.random() * 900,
      };
    });
  });

  document.body.appendChild(canvas);
  let raf = 0;
  const start = performance.now();
  const tick = (now: number) => {
    const time = now - start;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let pending = false;
    for (const g of grains) {
      const age = time - g.born;
      if (age >= g.life) continue;
      pending = true;
      if (age < 0) continue;
      const t = age / 1000;
      ctx.globalAlpha = 1 - age / g.life;
      ctx.fillStyle = g.c;
      ctx.fillRect(g.x + g.vx * t + Math.sin(t * 7 + g.y) * 4, g.y + g.vy * t - 25 * t * t, g.s, g.s);
    }
    if (pending) raf = requestAnimationFrame(tick);
    else canvas.remove();
  };
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    canvas.remove();
  };
}

/** Snaps away a random half of the page. Returns a function that reverses it. */
export function snap(reduced: boolean) {
  const units: HTMLElement[] = [];
  document.querySelectorAll("main, .footer").forEach((root) => {
    for (const child of root.children) collect(child, units);
  });
  // Fisher–Yates, then take exactly half.
  for (let i = units.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [units[i], units[j]] = [units[j], units[i]];
  }
  const doomed = units.slice(0, Math.ceil(units.length / 2));

  const running: Animation[] = [];
  const onScreen: { el: HTMLElement; delay: number }[] = [];
  const vanish = (el: HTMLElement) => {
    el.setAttribute("data-snapped", "");
    el.removeAttribute("data-snapping");
  };

  for (const el of doomed) {
    const r = el.getBoundingClientRect();
    // Only what the visitor can see is animated; the rest is simply gone when they scroll to it.
    if (reduced || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) {
      vanish(el);
      continue;
    }
    onScreen.push({ el, delay: Math.random() * STAGGER });
  }

  // Colours are read before the elements start to fade.
  const stopDust = dust(onScreen);

  for (const { el, delay } of onScreen) {
    el.setAttribute("data-snapping", "");
    const animation = el.animate(
      [
        { opacity: 1, filter: "blur(0px)", translate: "0 0", maskPosition: "100% 0" },
        { opacity: 0.9, filter: "blur(0.5px) sepia(0.6)", translate: "4px -2px", offset: 0.35 },
        { opacity: 0, filter: "blur(5px) sepia(1)", translate: "28px -16px", maskPosition: "0% 0" },
      ],
      { duration: DURATION, delay, easing: "ease-in", fill: "forwards" },
    );
    animation.onfinish = () => {
      vanish(el);
      animation.cancel();
    };
    running.push(animation);
  }

  return () => {
    stopDust();
    running.forEach((a) => a.cancel());
    for (const el of doomed) {
      el.removeAttribute("data-snapped");
      el.removeAttribute("data-snapping");
      const r = el.getBoundingClientRect();
      if (!reduced && r.bottom > 0 && r.top < innerHeight) {
        el.animate(
          [
            { opacity: 0, filter: "blur(5px)", translate: "28px -16px" },
            { opacity: 1, filter: "blur(0px)", translate: "0 0" },
          ],
          { duration: 700, delay: Math.random() * 400, easing: "ease-out", fill: "backwards" },
        );
      }
    }
  };
}
