import { useEffect, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import JobItem from "./JobItem.jsx";

const END_THRESHOLD = 3;

/**
 * Virtualized job list.
 *
 * Props:
 *  - jobs: Array of job items
 *  - onEndReached?: () => void
 *      If provided, fires when the user scrolls within END_THRESHOLD rows
 *      of the end of the list. Used for infinite scroll. The parent should
 *      ensure this is a stable callback (or the effect will re-fire often).
 *  - isLoadingMore?: boolean
 *      When true, renders a loading footer row inside the virtual list.
 */
export default function VirtualJobList({ jobs, onEndReached, isLoadingMore }) {
  const scrollRef = useRef(null);

  // Render an extra "loading" row when fetching the next page, so the
  // user sees feedback inside the same scroll container.
  const itemCount = jobs.length + (isLoadingMore ? 1 : 0);

  const rowVirtualizer = useVirtualizer({
    count: itemCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 72,
    overscan: 6,
    gap: 8,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  useEffect(() => {
    if (!onEndReached || isLoadingMore) return;
    const last = virtualItems[virtualItems.length - 1];
    if (!last) return;
    if (last.index >= jobs.length - END_THRESHOLD) {
      onEndReached();
    }
  }, [virtualItems, jobs.length, onEndReached, isLoadingMore]);

  return (
    <div className="virtual-list" ref={scrollRef}>
      <div
        role="list"
        aria-rowcount={jobs.length}
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((virtualRow) => {
          const isLoaderRow = virtualRow.index >= jobs.length;
          const job = jobs[virtualRow.index];
          return (
            <div
              key={virtualRow.key}
              role="listitem"
              data-index={virtualRow.index}
              ref={rowVirtualizer.measureElement}
              className="virtual-row"
              style={{
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {isLoaderRow ? (
                <div className="virtual-loader">Loading more jobs&hellip;</div>
              ) : (
                <JobItem job={job} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
