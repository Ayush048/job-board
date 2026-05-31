import { useState, useEffect } from "react";

export default function ApiInfo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="api-info-trigger"
        onClick={() => setOpen(true)}
        aria-label="View API reference"
        title="View API reference"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <span>API</span>
      </button>

      {open && (
        <div
          className="api-info-backdrop"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            className="api-info-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="api-info-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="api-info-header">
              <h3 id="api-info-title">Hacker News API Reference</h3>
              <button
                type="button"
                className="api-info-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <p className="api-info-desc">
              Build the job board against the public Hacker News Firebase API.
              No auth is required &mdash; all endpoints are JSON over HTTPS.
            </p>

            <section className="api-info-section">
              <span className="api-info-label">Base URL</span>
              <code className="api-info-code">
                https://hacker-news.firebaseio.com/v0
              </code>
            </section>

            <section className="api-info-section">
              <div className="api-info-row">
                <span className="api-info-method">GET</span>
                <code className="api-info-path">/jobstories.json</code>
              </div>
              <p>
                Returns an array of up to ~200 most recent job story IDs,
                ordered most-recent first.
              </p>
              <pre className="api-info-pre">{`// Response: number[]
[39971071, 39965403, 39962012, 39958844, ...]`}</pre>
            </section>

            <section className="api-info-section">
              <div className="api-info-row">
                <span className="api-info-method">GET</span>
                <code className="api-info-path">{"/item/<id>.json"}</code>
              </div>
              <p>
                Returns a single item (job, story, comment, etc.) by ID. For
                this exercise, only items with{" "}
                <code className="api-info-inline">{`type === "job"`}</code> are
                relevant.
              </p>
              <pre className="api-info-pre">{`// Response (job item)
{
  "id": 39971071,
  "by": "exampleuser",
  "type": "job",
  "title": "Acme (YC W24) is hiring engineers",
  "url": "https://...",
  "time": 1709932800,   // unix seconds
  "text": "<p>About us...</p>",
  "score": 1
}`}</pre>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
