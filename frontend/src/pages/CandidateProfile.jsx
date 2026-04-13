import { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function CandidateProfile() {

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    education: [{ degree: "", college: "", year: "" }],
    skills: [{ name: "", level: 50 }]
  });

  const candidateId = localStorage.getItem("userId");

  // FETCH PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/profile/${candidateId}`
        );

        if (res.data) {
          setProfile(res.data);
        }

      } catch (err) {
        console.log("No profile yet");
      }
    };

    fetchProfile();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // HANDLE EDUCATION CHANGE
  const handleEducationChange = (index, field, value) => {
    const updated = [...profile.education];
    updated[index][field] = value;
    setProfile({ ...profile, education: updated });
  };

  // ADD EDUCATION
  const addEducation = () => {
    setProfile({
      ...profile,
      education: [...profile.education, { degree: "", college: "", year: "" }]
    });
  };

  // HANDLE SKILL CHANGE
  const handleSkillChange = (index, field, value) => {
    const updated = [...profile.skills];
    updated[index][field] = value;
    setProfile({ ...profile, skills: updated });
  };

  // ADD SKILL
  const addSkill = () => {
    setProfile({
      ...profile,
      skills: [...profile.skills, { name: "", level: 50 }]
    });
  };

  // SAVE PROFILE
  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/profile", {
        ...profile,
        candidate: candidateId
      });

      alert("Profile Saved ✅");

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="profile-container">

      <h1>My Profile</h1>

      {/* PERSONAL */}
      <div className="section">
        <h2>Personal Details</h2>

        <input name="name" value={profile.name}
          onChange={handleChange} placeholder="Name" />

        <input name="email" value={profile.email}
          onChange={handleChange} placeholder="Email" />

        <input name="phone" value={profile.phone}
          onChange={handleChange} placeholder="Phone" />
      </div>

      {/* EDUCATION */}
      <div className="section">
        <h2>Education</h2>

        {profile.education.map((edu, i) => (
          <div key={i} className="row">

            <input
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) =>
                handleEducationChange(i, "degree", e.target.value)
              }
            />

            <input
              placeholder="College"
              value={edu.college}
              onChange={(e) =>
                handleEducationChange(i, "college", e.target.value)
              }
            />

            <input
              placeholder="Year"
              value={edu.year}
              onChange={(e) =>
                handleEducationChange(i, "year", e.target.value)
              }
            />

          </div>
        ))}

        <button onClick={addEducation}>+ Add Education</button>
      </div>

      {/* SKILLS */}
      <div className="section">
        <h2>Skills</h2>

        {profile.skills.map((skill, i) => (
          <div key={i} className="row">

            <input
              placeholder="Skill"
              value={skill.name}
              onChange={(e) =>
                handleSkillChange(i, "name", e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Level %"
              value={skill.level}
              onChange={(e) =>
                handleSkillChange(i, "level", e.target.value)
              }
            />

            {/* PROGRESS BAR */}
            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>

          </div>
        ))}

        <button onClick={addSkill}>+ Add Skill</button>
      </div>

      <button className="save-btn" onClick={handleSubmit}>
        Save Profile
      </button>

    </div>
  );
}

export default CandidateProfile;