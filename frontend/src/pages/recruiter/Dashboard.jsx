import { useEffect, useState } from "react";
import jobService from "../../services/jobService";
import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";

function Dashboard() {

  const [jobs, setJobs] = useState([]);

  const [stats, setStats] = useState({
  totalJobs: 0,
  totalApplicants: 0,
  interviews: 0,
  offers: 0
});

  const navigate = useNavigate();

  useEffect(() => {

    fetchJobs();
    fetchStats();

    const interval = setInterval(() => {
      fetchJobs();
      fetchStats();
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getMyJobs();
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs", error);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await jobService.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats", error);
    }
  };

  const deleteJob = async (id) => {
    try {
      await jobService.deleteJob(id);
      fetchJobs();
      fetchStats();
    } catch (error) {
      console.error("Delete error", error);
    }
  };

  /* Dashboard Stats */

  const totalJobs = stats.totalJobs;
  const totalApplicants = stats.totalApplicants;

  //const interviews = Math.floor(totalApplicants * 0.3);
  const interviews = stats.interviews;
  const offers = Math.floor(totalApplicants * 0.1);

  return (

    <div className="dashboard-container">

      {/* Sidebar */}

     <div className="sidebar">

  <h2 className="logo">ATS Portal</h2>

  <ul>

    <li className="active">🏠 Dashboard</li>

    <li onClick={() => navigate("/create-job")}>
      ➕ Post Job
    </li>

    <li onClick={() => navigate("/applicants")}>
      👥 Applicants
    </li>

    <li onClick={() => navigate("/interviews")}>
      📅 Interviews
     </li>

    <li>
      📊 Analytics
    </li>

    <li>
      ⚙ Settings
    </li>

  </ul>

</div>

      {/* Main */}

      <div className="dashboard-main">

        {/* Header */}

        <div className="dashboard-header">

          <div>
            <h1>Recruiter Dashboard</h1>
            <p>Manage your jobs and applicants</p>
          </div>

          <button
            className="add-job-btn"
            onClick={() => navigate("/create-job")}
          >
            + Post New Job
          </button>

        </div>

        {/* Stats */}

        <div className="stats-grid">

          <div className="stat-card blue">
            <h3>Total Jobs</h3>
            <p>{totalJobs}</p>
          </div>

          <div className="stat-card green">
            <h3>Total Applicants</h3>
            <p>{totalApplicants}</p>
          </div>

          <div className="stat-card purple">
            <h3>Interviews Scheduled</h3>
            <p>{interviews}</p>
          </div>

          <div className="stat-card orange">
            <h3>Offers Sent</h3>
            <p>{offers}</p>
          </div>

        </div>

        {/* Jobs Table */}

        <div className="table-section">

          <h2>Your Posted Jobs</h2>

          <table className="job-table">

            <thead>
              <tr>
                <th>Job Title</th>
                <th>Location</th>
                <th>Applicants</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {jobs.map((job) => (

                <tr key={job._id}>

                  <td>{job.title}</td>

                  <td>{job.location}</td>

                  <td>{job.applicantCount || 0}</td>

                  <td className="actions">

                    <button
                      className="view-btn"
                      onClick={() =>
                        navigate(`/job-applicants/${job._id}`)
                      }
                    >
                      Applicants
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-job/${job._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteJob(job._id)}
                    >
                      Delete
                    </button>

                    

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Analytics */}

        <div className="analytics-section">

          <h2>Hiring Analytics</h2>

          <div className="analytics-grid">

            <div className="chart-card">
              📊 Job Application Trends
            </div>

            <div className="chart-card">
              📈 Hiring Conversion Rate
            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;