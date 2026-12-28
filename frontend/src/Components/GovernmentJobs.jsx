
import { useEffect, useMemo, useState } from "react";
import "./GovernmentJobs.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function GovernmentJobs({ onClose }) {
  const [jobs, setJobs] = useState([]);
  const [sources, setSources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const [jobsResponse, sourcesResponse] = await Promise.all([
        fetch(`${API_URL}/jobs`),
        fetch(`${API_URL}/sources`)
      ]);

      if (!jobsResponse.ok || !sourcesResponse.ok) {
        throw new Error("Unable to connect to the backend API.");
      }

      const jobsData = await jobsResponse.json();
      const sourcesData = await sourcesResponse.json();

      if (!jobsData.success || !sourcesData.success) {
        throw new Error("Unable to load government job data.");
      }

      setJobs(jobsData.jobs || []);
      setSources(sourcesData.sources || []);
      setLastUpdated(new Date());

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();

    // Refresh notifications every 5 minutes.
    const interval = setInterval(fetchJobs, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(searchText) ||
        job.department.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || job.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [jobs, search, category]);

  return (
    <div className="government-jobs-page">

      <div className="jobs-header">
        <div>
          <span className="jobs-label">CAREER OPPORTUNITIES</span>
          <h1>Government Job Notifications</h1>
          <p>
            Discover recruitment notifications from official
            Central and State Government sources.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchJobs}
          disabled={loading}
        >
          {loading ? "Loading..." : "↻ Refresh Jobs"}
        </button>
        <button className="close-jobs-button"
          onClick={onClose}
         
>
  ✕ Close
</button>
      </div>

      <div className="jobs-stats">
        <div className="jobs-stat-card">
          <span>📢</span>
          <div>
            <small>Fetched Notifications</small>
            <h2>{jobs.length}</h2>
          </div>
        </div>

        <div className="jobs-stat-card">
          <span>🏛️</span>
          <div>
            <small>Official Sources</small>
            <h2>{sources.length}</h2>
          </div>
        </div>

        <div className="jobs-stat-card">
          <span>🔍</span>
          <div>
            <small>Matching Results</small>
            <h2>{filteredJobs.length}</h2>
          </div>
        </div>
      </div>

      <div className="jobs-filter-section">

        <input
          type="text"
          placeholder="Search job title or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Government Jobs</option>
          <option value="Central Government">
            Central Government
          </option>
          <option value="State Government">
            State Government
          </option>
        </select>

      </div>

      {lastUpdated && (
        <p className="last-updated">
          Last fetched: {lastUpdated.toLocaleString()}
        </p>
      )}

      {error && (
        <div className="jobs-error">
          {error}
          <button onClick={fetchJobs}>Try Again</button>
        </div>
      )}

      {loading && (
        <div className="jobs-loading">
          Fetching official notifications...
        </div>
      )}

      {!loading && !error && (
        <div className="jobs-list">

          {filteredJobs.length === 0 ? (
            <div className="no-jobs">
              <h3>No matching notifications found</h3>
              <p>Try changing your search or refreshing the data.</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <article className="job-card" key={job.id}>

                <div className="job-card-header">
                  <span className="job-category">
                    {job.category}
                  </span>
                  <span className="job-source">
                    {job.source}
                  </span>
                </div>

                <h3>{job.title}</h3>

                <p className="job-department">
                  🏛️ {job.department}
                </p>

                <div className="job-dates">
                  <span>
                    Published: {
                      job.publishedDate
                        ? new Date(job.publishedDate).toLocaleDateString()
                        : "Not provided"
                    }
                  </span>

                  {job.applicationEnd && (
                    <span>
                      Closing: {
                        new Date(job.applicationEnd).toLocaleDateString()
                      }
                    </span>
                  )}
                </div>

                <div className="job-actions">

                  {job.notificationUrl && (
                    <a
                      href={job.notificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Notification PDF ↗
                    </a>
                  )}

                  <a
                    href={job.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Official Website ↗
                  </a>

                </div>

              </article>
            ))
          )}

        </div>
      )}

      <section className="official-sources">
        <h2>Official Recruitment Portals</h2>
        <p>
          Other government sources are listed here. Their live
          notification APIs will be integrated separately.
        </p>

        <div className="source-grid">
          {sources.map((source) => (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-card"
            >
              <strong>{source.name}</strong>
              <span>{source.level}</span>
              <small>{source.type} ↗</small>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
}

export default GovernmentJobs;
