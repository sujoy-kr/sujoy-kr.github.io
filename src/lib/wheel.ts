import { reduced } from "./motion";

/** How quickly the page catches up with the wheel, per ms: higher is snappier. */
const PULL = 1 / 60;
/** A trackpad keeps sending small steps; one of them that looks like a wheel notch is still a trackpad, for this long (ms). */
const SAME_GESTURE = 250;

/** Whether the pointer is over something that scrolls up and down by itself, such as the CV or a code block. */
function overScroller(target: EventTarget | null) {
  for (let node = target as Element | null; node && node !== document.body; node = node.parentElement) {
    if (node.scrollHeight > node.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true;
  }
  return false;
}

/**
 * Glides the page for mouse wheels, which otherwise move it in steps. One position per screen refresh, whatever the
 * refresh rate. Trackpads, touch, keys and the scrollbar already move smoothly and stay with the browser, as does
 * everything for visitors who asked for less movement. Returns a stop function.
 */
export function smoothWheel() {
  const root = document.documentElement;
  let frame = 0;
  let last = 0;
  let at = 0;
  let target = 0;
  let speed = 0; // px per ms; carried from notch to notch, so that a turning wheel gives one even movement
  let trackpad = -Infinity;

  const go = (top: number) => window.scrollTo({ top, behavior: "instant" });
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    speed = 0;
  };
  const step = (now: number) => {
    // Something else moved the page (a link, the scrollbar, its end), or it is being pictured for a transition.
    if (Math.abs(window.scrollY - at) > 2 || root.dataset.vt) return stop();
    const time = Math.min(Math.max(now - last, 0), 50);
    last = now;
    // A critically damped spring: starts gently, settles without swinging past.
    const gap = at - target;
    const push = speed + PULL * gap;
    const fade = Math.exp(-PULL * time);
    at = target + (gap + push * time) * fade;
    speed = (speed - PULL * push * time) * fade;
    if (Math.abs(at - target) < 0.5 && Math.abs(speed) < 0.02) {
      go(target);
      return stop();
    }
    go(at);
    frame = requestAnimationFrame(step);
  };
  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || !e.deltaY || e.deltaX) return;
    const notch = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
    if (e.deltaMode === 0 && (!notch || notch % 120 !== 0 || Math.abs(e.deltaY) < 30)) trackpad = e.timeStamp;
    if (e.timeStamp - trackpad < SAME_GESTURE) return stop();
    // The image viewer locks the page.
    if (reduced() || root.dataset.vt || root.style.overflow === "hidden" || overScroller(e.target)) return stop();
    e.preventDefault();
    const distance = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? root.clientHeight * 0.9 : 1);
    if (!frame) {
      at = target = window.scrollY;
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    target = Math.min(Math.max(target + distance, 0), root.scrollHeight - root.clientHeight);
  };
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", stop);
  window.addEventListener("pointerdown", stop);
  return () => {
    stop();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", stop);
    window.removeEventListener("pointerdown", stop);
  };
}
