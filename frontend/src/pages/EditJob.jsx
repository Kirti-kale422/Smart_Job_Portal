import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jobService from "../services/jobService";

function EditJob() {
  const { id } = useParams(); // gets job_id from URL
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    location: "",
    description: "",
    company: ""
  });

  // Fetch job details on mount
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        console.error("Error fetching job", err);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await jobService.updateJob(id, job); // PUT request
      navigate(-1); // back to dashboard
    } catch (err) {
      console.error("Update error", err);
    }
  };

  return (
    <div className="edit-job-container">
      <h2>Edit Job</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          name="title"
          value={job.title}
          onChange={handleChange}
        />

        <label>Location</label>
        <input
          name="location"
          value={job.location}
          onChange={handleChange}
        />

        <label>Company</label>
        <input
          name="company"
          value={job.company}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          value={job.description}
          onChange={handleChange}
        />

        <button type="submit">Update Job</button>
      </form>
    </div>
  );
}

export default EditJob;