"use client";

import { useLayoutEffect, type RefObject } from "react";

/**
 * Keeps a marker (a pill, an underline) under the active child of `container`: writes the child's position and size to
 * `--x`, `--y`, `--w` and `--h`, and CSS moves the marker there. `data-glide` is "none" while nothing is active, "set"
 * for one frame when the marker must jump (first placement, resize, new font), and "on" when it may travel.
 */
export function useGlide(container: RefObject<HTMLElement | null>, active: string, key: string) {
  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    let frame = 0;
    let last = "";
    const place = (travel: boolean) => {
      const item = root.querySelector<HTMLElement>(active);
      if (!item || !item.offsetWidth) {
        last = "";
        root.dataset.glide = "none";
        return;
      }
      const box = [item.offsetLeft, item.offsetTop, item.offsetWidth, item.offsetHeight];
      if (box.join() === last) return;
      last = box.join();
      // Also when still "set": an earlier run may have been cleaned up before its frame turned the marker on.
      if (!travel || root.dataset.glide !== "on") {
        root.dataset.glide = "set";
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (root.dataset.glide === "set") root.dataset.glide = "on";
        });
      }
      ["--x", "--y", "--w", "--h"].forEach((name, i) => root.style.setProperty(name, `${box[i]}px`));
    };
    place(true);
    const observer = new ResizeObserver(() => place(false));
    observer.observe(root);
    [...root.children].forEach((child) => observer.observe(child));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [container, active, key]);
}
