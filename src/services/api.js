import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getProjectReport = () => API.post("/project-report", {});
export const changePassword = (data) => API.post("/change-password", data);
// Add Company API
export const addCompany = (data) => API.post("/add-company", data);
export const getCompanyList = (data) => API.get("/company-list", data);

