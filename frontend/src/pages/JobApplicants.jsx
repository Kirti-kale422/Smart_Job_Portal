import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function JobApplicants() {

  const { jobId } = useParams();
  const navigate = useNavigate();

  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/applications/job/${jobId}`
      );

      setApplicants(res.data);

    } catch (error) {

      console.error("Error fetching applicants:", error);

    } finally {

      setLoading(false);

    }

  }; 
  

  return (

    <div style={{ padding: "30px" }}>

      <h2>Applicants For This Job</h2>

      <button
        style={{ marginBottom: "20px" }}
        onClick={() => navigate(-1)}
      >
        ← Back to Dashboard
      </button>

      {loading ? (

        <p>Loading applicants...</p>

      ) : (

        <table border="1" cellPadding="10" width="100%">

          <thead>

            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Resume</th>
            </tr>

          </thead>

          <tbody>

            {applicants.length === 0 ? (

              <tr>
                <td colSpan="3" style={{ textAlign: "center" }}>
                  No Applicants Yet
                </td>
              </tr>

            ) : (

              applicants.map((a) => (

                <tr key={a._id}>

                  <td>{a.candidate?.name || "N/A"}</td>

                  <td>{a.candidate?.email || "N/A"}</td>

                  <td>
                    {a.resume ? (
                      <a href={a.resume} target="_blank">
                        View Resume
                      </a>
                    ) : (
                      "No Resume"
                    )}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      )}

    </div>

  );

}

export default JobApplicants;