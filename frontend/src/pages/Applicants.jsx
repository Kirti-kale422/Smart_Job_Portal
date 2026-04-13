import React, { useEffect, useState } from "react";
import { getApplications } from "../services/applicationService";
import{useNavigate}from"react-router-dom";
const Applicants = () => {

  const [applications, setApplications] = useState([]);
   const navigate=useNavigate();
  const fetchApplications = async () => {
    try {

      const data = await getApplications();
      setApplications(data);

    } catch (error) {
      console.log("Error fetching applications", error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div>

      <h2>Applicants</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Candidate</th>
            <th>Email</th>
            <th>Job</th>
            <th>Resume</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          
            {
              Applicants.length==0&&<p>No applicant for this job yet.</p>
            }
          
          

          {applications.map((app) => (

            <tr key={app._id}>

              <td>{app.candidate?.name}</td>
              <td>{app.candidate?.email}</td>
              <td>{app.job?.title}</td>

              <td>
                <a
                  href={`http://localhost:5000/${app.resume}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
              </td>

              <td>{app.status}</td>

              <td>
                <button
  onClick={() => navigate(`/schedule-interview/${app._id}`)}
>
  Schedule Interview
</button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Applicants;