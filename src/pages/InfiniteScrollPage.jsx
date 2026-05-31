import VirtualJobList from "../components/VirtualJobList.jsx";
import { useJobs } from "../hooks/useJobs.js";

/**
 * Same fetch + same UI as the Load More page; the only difference is
 * that we pass `onEndReached` to the virtual list so the next batch
 * loads automatically when the user scrolls near the bottom.
 *
 * `loadMore` from useJobs has stable identity (useCallback + refs),
 * which keeps the auto-load effect in VirtualJobList from over-firing.
 */
export default function InfiniteScrollPage() {
  const { loading, loadingMore, jobs, loadMore, hasMore } = useJobs();

  if (loading) {
    return <div className="loader-text">Loading...</div>;
  }

  return (
    <div className="job-list-wrapper">
      <VirtualJobList
        jobs={jobs}
        onEndReached={hasMore ? loadMore : undefined}
        isLoadingMore={loadingMore}
      />
    </div>
  );
}
