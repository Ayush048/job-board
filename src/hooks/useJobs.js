import { useState, useEffect, useRef, useCallback } from "react";

const HN_API = "https://hacker-news.firebaseio.com/v0";
const JOB_STORIES_URL = `${HN_API}/jobstories.json`;
const itemUrl = (id) => `${HN_API}/item/${id}.json`;

export const PAGE_SIZE = 6;

const fetchJobsByIds = async (ids) => {
  const results = await Promise.allSettled(
    ids.map((id) => fetch(itemUrl(id)).then((resp) => resp.json())),
  );
  return results
    .filter((r) => r.status === "fulfilled")
    .map((r) => r.value);
};

/**
 * Fetches HN job stories with cursor-style pagination.
 * Returns the same shape regardless of whether the consumer
 * is "Load more" button-driven or scroll-driven.
 */
export function useJobs() {
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pendingIds, setPendingIds] = useState([]);
  const [jobs, setJobs] = useState([]);

  // Refs let `loadMore` keep stable identity while still reading
  // the latest state — critical for the infinite-scroll effect
  // so it doesn't fire on every render.
  const pendingIdsRef = useRef(pendingIds);
  const loadingMoreRef = useRef(loadingMore);
  pendingIdsRef.current = pendingIds;
  loadingMoreRef.current = loadingMore;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const resp = await fetch(JOB_STORIES_URL);
        const allIds = await resp.json();
        if (cancelled) return;
        const initialJobs = await fetchJobsByIds(allIds.slice(0, PAGE_SIZE));
        if (cancelled) return;
        setJobs(initialJobs);
        setPendingIds(allIds.slice(PAGE_SIZE));
        setLoading(false);
      } catch {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const loadMore = useCallback(async () => {
    if (loadingMoreRef.current) return;
    if (pendingIdsRef.current.length === 0) return;

    setLoadingMore(true);
    const nextBatch = pendingIdsRef.current.slice(0, PAGE_SIZE);
    setPendingIds(pendingIdsRef.current.slice(PAGE_SIZE));

    try {
      const moreJobs = await fetchJobsByIds(nextBatch);
      setJobs((prev) => [...prev, ...moreJobs]);
    } catch {
      // ignore
    } finally {
      setLoadingMore(false);
    }
  }, []);

  return {
    loading,
    loadingMore,
    jobs,
    loadMore,
    hasMore: pendingIds.length > 0,
  };
}
