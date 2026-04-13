import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/common/Navbar";

function Applications() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/applications")
      .then(res => setApplications(res.data))
      .catch(err => console.log(err));
  }, []);

  
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Applications</h2>

        {applications.map(app => (
          <div key={app._id} className="app-card">
            <h3>{app.candidateName}</h3>
            <p>Status: {app.status}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Applications;