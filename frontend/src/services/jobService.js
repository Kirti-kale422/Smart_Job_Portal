import axios from "axios";

const API_URL = "http://localhost:5000/api/jobs";

const createJob = async (jobData) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(API_URL, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const getMyJobs = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const getDashboardStats = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/stats/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const deleteJob = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

const getJobById = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const updateJob = async (id, jobData) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(`${API_URL}/${id}`, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const getCandidateStats = async (candidateId) => {

  const response = await axios.get(
    `http://localhost:5000/api/candidate/total-applications/${candidateId}`
  );

  return response.data;
};

const getMyApplications = async (candidateId) => {

  const response = await axios.get(
    `http://localhost:5000/api/applications/my/${candidateId}`
  );

  return response.data;
};

const jobService = {
  createJob,
  getMyJobs,
  getDashboardStats,
  deleteJob,
  getJobById,
  updateJob,
  getCandidateStats,
  getMyApplications
};

export default jobService;