import axios from "axios";

const API_URL = "http://localhost:5000/api/candidate";

export const getTotalApplications = async (candidateId) => {
  const response = await axios.get(`${API_URL}/total-applications/${candidateId}`);
  return response.data;
};