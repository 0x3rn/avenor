"use client";

import * as React from "react";

const HIDE_DELAY_MS = 1000;

export function AutoHideScrollbar() {
  React.useEffect(() => {
    const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();

    const markScrolling = (target: EventTarget | null) => {
      const element =
        target === document || target === window || !(target instanceof Element)
          ? document.documentElement
          : target;

      element.setAttribute("data-scrolling", "true");

      const existingTimer = timers.get(element);
      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      const nextTimer = setTimeout(() => {
        element.removeAttribute("data-scrolling");
        timers.delete(element);
      }, HIDE_DELAY_MS);

      timers.set(element, nextTimer);
    };

    const handleScroll = (event: Event) => {
      markScrolling(event.target);
    };

    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
    };
  }, []);

  return null;
}
