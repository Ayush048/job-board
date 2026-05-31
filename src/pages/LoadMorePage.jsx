import VirtualJobList from "../components/VirtualJobList.jsx";
import { useJobs } from "../hooks/useJobs.js";

export default function LoadMorePage() {
  const { loading, loadingMore, jobs, loadMore, hasMore } = useJobs();

  if (loading) {
    return <div className="loader-text">Loading...</div>;
  }

  return (
    <div className="job-list-wrapper">
      <VirtualJobList jobs={jobs} />
      {hasMore && (
        <button onClick={loadingMore ? undefined : loadMore}>
          {loadingMore ? "Loading..." : "Load more jobs"}
        </button>
      )}
    </div>
  );
}
