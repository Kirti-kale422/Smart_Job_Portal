import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function ScheduleInterview() {

  const { id } = useParams();

  const [form, setForm] = useState({
    interviewDate: "",
    interviewTime: "",
    interviewer: "",
    mode: "",
    meetingLink: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/interviews/schedule",
        {
          application: id,
          ...form
        }
      );

      alert("Interview Scheduled");

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div>

      <h2>Schedule Interview</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="date"
          name="interviewDate"
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="interviewTime"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="interviewer"
          placeholder="Interviewer Name"
          onChange={handleChange}
        />

        <select name="mode" onChange={handleChange}>
          <option>Online</option>
          <option>Offline</option>
        </select>

        <input
          type="text"
          name="meetingLink"
          placeholder="Meeting Link"
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          onChange={handleChange}
        />

        <button type="submit">
          Schedule Interview
        </button>

      </form>

    </div>

  );
}

export default ScheduleInterview;