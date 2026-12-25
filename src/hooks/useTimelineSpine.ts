import { useEffect, useRef } from "react";

interface UseTimelineSpineOptions {
  enabled: boolean;
  itemCount: number;
  selectedDate: string;
  replayKey: number;
}

export function useTimelineSpine({
  enabled,
  itemCount,
  selectedDate,
  replayKey,
}: UseTimelineSpineOptions) {
  const spineRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!enabled || itemCount === 0) return;

    const spine = spineRef.current;
    if (!spine) return;

    let scrollContainer: HTMLElement | null = spine.parentElement;
    while (scrollContainer && scrollContainer !== document.body) {
      const style = getComputedStyle(scrollContainer);
      if (
        /(auto|scroll)/.test(style.overflowY) &&
        scrollContainer.scrollHeight > scrollContainer.clientHeight
      ) {
        break;
      }
      scrollContainer = scrollContainer.parentElement;
    }

    const containerEl =
      scrollContainer && scrollContainer !== document.body ? scrollContainer : null;
    const eventTarget: EventTarget = containerEl ?? window;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const spineRect = spine.getBoundingClientRect();
      const trackTop = 8;
      const trackHeight = Math.max(1, spineRect.height - 16);

      const viewTop = containerEl ? containerEl.getBoundingClientRect().top : 0;
      const viewHeight = containerEl ? containerEl.clientHeight : window.innerHeight;

      const anchorY = viewTop + viewHeight * 0.45;
      const rawRatio = (anchorY - (spineRect.top + trackTop)) / trackHeight;
      const ratio = Math.min(1, Math.max(0, rawRatio));

      if (barRef.current) {
        barRef.current.style.height = `${ratio * trackHeight}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(-50%, ${
          trackTop + ratio * trackHeight - 8
        }px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    eventTarget.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      eventTarget.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, itemCount, selectedDate, replayKey]);

  return { spineRef, barRef, dotRef };
}
