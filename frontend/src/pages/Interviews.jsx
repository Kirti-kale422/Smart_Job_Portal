import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Interviews.css";

function Interviews() {

  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/interviews"
      );
      setInterviews(res.data);
    } catch (error) {
      console.error("Error fetching interviews", error);
    }
  };

  const updateStatus = async (id, status) => {
    try {

      await axios.put(
        `http://localhost:5000/api/interviews/${id}`,
        { status }
      );

      fetchInterviews();

    } catch (error) {
      console.error("Status update error", error);
    }
  };

  return (

    <div className="interviews-container">

      <h2 className="page-title">Scheduled Interviews</h2>

      <div className="table-card">

        <table className="interview-table">

          <thead>
            <tr>
              <th>Candidate</th>
              <th>Job</th>
              <th>Date</th>
              <th>Time</th>
              <th>Interviewer</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {interviews.length === 0 ? (

              <tr>
                <td colSpan="7" className="no-data">
                  No Interviews Scheduled
                </td>
              </tr>

            ) : (

              interviews.map((i) => (

                <tr key={i._id}>

                  <td>{i.application?.candidate?.name}</td>

                  <td>{i.application?.job?.title}</td>

                  <td>{i.interviewDate}</td>

                  <td>{i.interviewTime}</td>

                  <td>{i.interviewer}</td>

                  <td>
                    <span className={`status ${i.status?.toLowerCase()}`}>
                      {i.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className="complete-btn"
                      onClick={() => updateStatus(i._id,"Completed")}
                    >
                      Complete
                    </button>

                    <button
                      className="reschedule-btn"
                      onClick={() => updateStatus(i._id,"Rescheduled")}
                    >
                      Reschedule
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() => updateStatus(i._id,"Cancelled")}
                    >
                      Cancel
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default Interviews;