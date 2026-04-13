import { useEffect, useState } from "react";
import jobService from "../../services/jobService";
import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";
import CandidateProfile from "../CandidateProfile";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]); // New: Available jobs
  const [stats, setStats] = useState({
    totalApplications: 0,
    shortlisted: 0,
    interviews: 0,
    offers: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
    fetchStats();
    fetchJobs(); // Fetch available jobs
  }, []);

  // Fetch candidate applications
  const fetchApplications = async () => {
    try {
      const candidateId = localStorage.getItem("userId");
      if (!candidateId) {
        console.error("Candidate ID not found");
        return;
      }
      const data = await jobService.getMyApplications(candidateId);
      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications", error);
    }
  };

  // Fetch candidate stats
  const fetchStats = async () => {
    try {
      const candidateId = localStorage.getItem("userId");
      if (!candidateId) {
        console.error("Candidate ID missing");
        return;
      }
      const data = await jobService.getCandidateStats(candidateId);
      setStats({
        totalApplications: data.totalApplications || 0,
        shortlisted: data.shortlisted || 0,
        interviews: data.interviews || 0,
        offers: data.offers || 0,
      });
    } catch (error) {
      console.error("Error fetching stats", error);
    }
  };

  // Fetch available jobs
  const fetchJobs = async () => {
    try {
      const data = await jobService.getAllJobs(); // New API call
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs", error);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">ATS Portal</h2>
        <ul>
          <li className="active">🏠 Dashboard</li>
          <li onClick={() => navigate("/jobs")}>🔍 Browse Jobs</li>
          <li onClick={() => navigate("/candidate/applied-jobs")}>
            📄 My Applications
          </li>
          <li onClick={() => navigate("/candidate/profile")}>👤 My Profile</li>
          <li onClick={() => navigate("/interviews")}>📅 Interviews</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* Main Section */}
      <div className="dashboard-main">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>Candidate Dashboard</h1>
            <p>Track your applications and job opportunities</p>
          </div>
          <button className="add-job-btn" onClick={() => navigate("/jobs")}>
            Browse Jobs
          </button>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card blue">
            <h3>Total Applications</h3>
            <p>{stats.totalApplications}</p>
          </div>
          <div className="stat-card green">
            <h3>Shortlisted</h3>
            <p>{stats.shortlisted}</p>
          </div>
          <div className="stat-card purple">
            <h3>Interviews Scheduled</h3>
            <p>{stats.interviews}</p>
          </div>
          <div className="stat-card orange">
            <h3>Offers Received</h3>
            <p>{stats.offers}</p>
          </div>
        </div>

        {/* My Applications Table */}
        <div className="table-section">
          <h2>My Applications</h2>
          <table className="job-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="4">No applications yet</td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app._id}>
                    <td>{app.job?.title}</td>
                    <td>{app.job?.company}</td>
                    <td>{app.status}</td>
                    <td className="actions">
                      <button
                        className="view-btn"
                        onClick={() => navigate(`/job/${app.job?._id}`)}
                      >
                        View Job
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Available Jobs Section */}
        <div className="table-section">
          <h2>Available Jobs</h2>
          <table className="job-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan="4">No jobs available</td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr key={job._id}>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td className="actions">
                      <button
                        className="apply-btn"
                        onClick={() => navigate(`/apply/${job._id}`)}
                      >
                        Apply Now
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;