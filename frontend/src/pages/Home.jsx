import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import "./Home.css";

import heroImg from "../assets/hero.svg";
import candidateImg from "../assets/candidate.svg";
import recruiterImg from "../assets/recruiter.svg";

import google from "../assets/google.png";
import amazon from "../assets/amazon.png";
import microsoft from "../assets/microsoft.png";
import tcs from "../assets/tcs.png";
import infosys from "../assets/infosys.png";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <h1>Hire Smarter. Grow Faster.</h1>
          <p>
            A modern ATS & Job Portal connecting top talent with top companies.
            Built for professionals and recruiters.
          </p>
          <div className="hero-buttons">
            <Link to="/jobs-info" className="primary-btn">
              Explore Jobs
            </Link>
            <Link to="/register" className="outline-btn">
              Get Started
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <img src={heroImg} alt="Job Portal" />
        </div>
      </section>

      {/* TRUSTED COMPANIES */}
      <section className="companies">
        <p>Trusted by teams at</p>
        <div className="logo-container">
          <img src={google} alt="Google" />
          <img src={amazon} alt="Amazon" />
          <img src={microsoft} alt="Microsoft" />
          <img src={tcs} alt="TCS" />
          <img src={infosys} alt="Infosys" />
        </div>
      </section>

      {/* ROLE SECTION */}
      <section className="roles-section">
        <h2>Built For Everyone</h2>

        <div className="role-card">
          <img src={candidateImg} alt="Candidate" />
          <div className="role-text">
            <h3>For Candidates</h3>
            <p>
              Discover jobs, apply instantly, and track application status
              through your personal dashboard.
            </p>
            <Link to="/login" className="primary-btn small">
              Join as Candidate
            </Link>
          </div>
        </div>

        <div className="role-card reverse">
          <img src={recruiterImg} alt="Recruiter" />
          <div className="role-text">
            <h3>For Recruiters</h3>
            <p>
              Post jobs, manage applications, and streamline hiring with
              powerful tracking tools.
            </p>
            <Link to="/login" className="primary-btn small">
              Join as Recruiter
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        © 2026 Smart Job Portal | Designed for Real World Hiring
      </footer>
    </>
  );
}

export default Home;