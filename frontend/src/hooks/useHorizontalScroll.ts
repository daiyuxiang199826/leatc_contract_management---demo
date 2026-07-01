import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export function useHorizontalScroll(
  tableWrapperRef: RefObject<HTMLDivElement | null>,
  scrollbarTrackRef: RefObject<HTMLDivElement | null>,
) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const syncing = useRef(false);

  useEffect(() => {
    const wrapper = tableWrapperRef.current;
    const track = scrollbarTrackRef.current;
    const spacer = spacerRef.current;
    if (!wrapper || !track || !spacer) return;

    const syncSpacerWidth = () => {
      const tableEl = wrapper.querySelector('table') as HTMLElement | null;
      if (tableEl) {
        spacer.style.width = `${tableEl.scrollWidth}px`;
      }
    };

    syncSpacerWidth();

    const resizeObserver = new ResizeObserver(syncSpacerWidth);
    resizeObserver.observe(wrapper);

    const onWrapperScroll = () => {
      if (syncing.current) return;
      syncing.current = true;
      track.scrollLeft = wrapper.scrollLeft;
      requestAnimationFrame(() => { syncing.current = false; });
    };

    const onTrackScroll = () => {
      if (syncing.current) return;
      syncing.current = true;
      wrapper.scrollLeft = track.scrollLeft;
      requestAnimationFrame(() => { syncing.current = false; });
    };

    wrapper.addEventListener('scroll', onWrapperScroll);
    track.addEventListener('scroll', onTrackScroll);

    return () => {
      resizeObserver.disconnect();
      wrapper.removeEventListener('scroll', onWrapperScroll);
      track.removeEventListener('scroll', onTrackScroll);
    };
  }, [tableWrapperRef, scrollbarTrackRef]);

  return spacerRef;
}
