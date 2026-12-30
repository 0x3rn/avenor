"use client";

import * as React from "react";

const HIDE_DELAY_MS = 900;
const MIN_THUMB_PX = 36;
const EDGE_INSET_PX = 4;

interface OverlayThumbState {
  visible: boolean;
  top: number;
  left: number;
  height: number;
}

export function AutoHideScrollbar() {
  const [thumb, setThumb] = React.useState<OverlayThumbState>({
    visible: false,
    top: 0,
    left: 0,
    height: 0,
  });

  React.useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;

    const updateForTarget = (target: EventTarget | null) => {
      const isRoot =
        target === document ||
        target === window ||
        target === document.documentElement ||
        target === document.body ||
        !(target instanceof HTMLElement);

      let scrollTop = 0;
      let scrollHeight = 0;
      let clientHeight = 0;
      let trackTop = EDGE_INSET_PX;
      let trackLeft = window.innerWidth - 6 - EDGE_INSET_PX;
      let trackHeight = window.innerHeight - EDGE_INSET_PX * 2;

      if (isRoot) {
        const docEl = document.documentElement;
        scrollTop = window.scrollY || docEl.scrollTop;
        scrollHeight = docEl.scrollHeight;
        clientHeight = window.innerHeight;
      } else {
        const rect = target.getBoundingClientRect();
        scrollTop = target.scrollTop;
        scrollHeight = target.scrollHeight;
        clientHeight = target.clientHeight;
        trackTop = rect.top + EDGE_INSET_PX;
        trackLeft = rect.right - 6 - EDGE_INSET_PX;
        trackHeight = Math.max(0, rect.height - EDGE_INSET_PX * 2);
      }

      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 1 || trackHeight <= MIN_THUMB_PX) {
        return;
      }

      const ratio = clientHeight / scrollHeight;
      const thumbHeight = Math.max(MIN_THUMB_PX, Math.min(trackHeight, trackHeight * ratio));
      const maxThumbTravel = trackHeight - thumbHeight;
      const thumbTop = trackTop + (scrollTop / maxScroll) * maxThumbTravel;

      setThumb({
        visible: true,
        top: Math.round(thumbTop),
        left: Math.round(trackLeft),
        height: Math.round(thumbHeight),
      });

      if (hideTimer) {
        clearTimeout(hideTimer);
      }
      hideTimer = setTimeout(() => {
        setThumb((prev) => ({ ...prev, visible: false }));
      }, HIDE_DELAY_MS);
    };

    const handleScroll = (event: Event) => {
      const target = event.target;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        updateForTarget(target);
      });
    };

    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
      if (hideTimer) clearTimeout(hideTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (thumb.height <= 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="auto-hide-scrollbar-thumb"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "6px",
        height: `${thumb.height}px`,
        transform: `translate3d(${thumb.left}px, ${thumb.top}px, 0)`,
        borderRadius: "9999px",
        backgroundColor: "rgba(23, 36, 58, 0.36)",
        opacity: thumb.visible ? 1 : 0,
        transition: "opacity 180ms ease-out",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
