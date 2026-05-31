export default function JobItem({ job }) {
  return (
    <div className="job-container">
      <b>{job.title}</b>
      <div style={{ paddingTop: 4, fontSize: 12 }}>
        By {job.by} &bull; {new Date(job.time).toLocaleDateString()}
      </div>
    </div>
  );
}
