import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs")
      .then(res => setJobs(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Available Jobs</h2>

        {jobs.map(job => (
          <div key={job._id} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <button>Apply</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Jobs;