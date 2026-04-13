/*icls
mport { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import CandidateDashboard from "../pages/candidate/Dashboard";
import RecruiterDashboard from "./pages/recruiter/Dashboard";
import CreateJob from "../pages/recruiter/CreateJob";
import ProtectedRoute from "./routes/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/candidate-dashboard"
        element={
          <ProtectedRoute>
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter-dashboard"
        element={
          <ProtectedRoute>
            <RecruiterDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-job"
        element={
          <ProtectedRoute>
            <CreateJob />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;*/
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import CandidateDashboard from "../pages/candidate/Dashboard";
import RecruiterDashboard from "../pages/recruiter/Dashboard";
import CreateJob from "../pages/recruiter/CreateJob";
import Applicants from "../pages/Applicants"
import ProtectedRoute from "./ProtectedRoute";
import ScheduleInterview from "../pages/ScheduleInterview";
import Interviews from"../pages/Interviews";
import JobApplicant from "../pages/JobApplicants";
import EditJob from "../pages/EditJob";
import JobsInfo from "../pages/JobsInfo";
import CandidateProfile from "../pages/CandidateProfile";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/candidate-dashboard" element={<CandidateDashboard />} />
      <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
      <Route path="/create-job" element={<CreateJob />} />
      <Route path="/applicants" element={<Applicants />} />
      <Route path="/schedule-interview/:id"element={<ScheduleInterview />}/>
      <Route path="/interviews" element={<Interviews />} />
     <Route path="/job-applicants/:jobId" element={<JobApplicant />} />
     <Route path="/edit-job/:id" element={<EditJob />} />
     <Route path="/jobs-info" element={<JobsInfo />} />
     <Route path="/candidate/profile"element={<CandidateProfile/>}/>
    </Routes>
  );
}

export default AppRoutes;