import { Link } from "react-router-dom";
import "./JobsInfo.css";

function JobsInfo() {
  return (
    <div className="jobs-page">

      {/* HERO SECTION */}
      <section className="jobs-hero">
        <h1>Discover Your Next Career Opportunity</h1>
        <p>
          Smart Job Portal helps talented professionals connect with leading
          companies around the world. Start your journey today and find the
          role that matches your passion.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="btn-primary">Get Started</button>
          </Link>

          <Link to="/login">
            <button className="btn-outline">Login</button>
          </Link>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="jobs-section">

        <h2>How It Works</h2>

        <div className="cards">

          <div className="card">
            <h3>Create Profile</h3>
            <p>
              Sign up and create your professional candidate profile in
              minutes.
            </p>
          </div>

          <div className="card">
            <h3>Browse Jobs</h3>
            <p>
              Explore hundreds of job opportunities posted by verified
              recruiters.
            </p>
          </div>

          <div className="card">
            <h3>Apply Instantly</h3>
            <p>
              Submit your application easily and attach your resume with one
              click.
            </p>
          </div>

          <div className="card">
            <h3>Track Progress</h3>
            <p>
              Monitor application status and interview updates from your
              dashboard.
            </p>
          </div>

        </div>

      </section>


      {/* BENEFITS */}
      <section className="jobs-section light">

        <h2>Why Choose Smart Job Portal</h2>

        <div className="benefit-grid">

          <div className="benefit">
            <span>✔</span>
            Verified Companies
          </div>

          <div className="benefit">
            <span>✔</span>
            Easy Job Applications
          </div>

          <div className="benefit">
            <span>✔</span>
            Real-time Application Tracking
          </div>

          <div className="benefit">
            <span>✔</span>
            Interview Scheduling Updates
          </div>

          <div className="benefit">
            <span>✔</span>
            Secure Candidate Profiles
          </div>

          <div className="benefit">
            <span>✔</span>
            Modern Hiring Experience
          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="cta">

        <h2>Start Your Career Journey Today</h2>

        <p>
          Join thousands of candidates discovering better job opportunities
          through Smart Job Portal.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="btn-primary">Register Now</button>
          </Link>

          <Link to="/login">
            <button className="btn-outline">Login</button>
          </Link>
        </div>

      </section>

    </div>
  );
}

export default JobsInfo;