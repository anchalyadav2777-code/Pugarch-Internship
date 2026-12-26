import axios from "axios";

const API = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`,
    headers: {
        "Content-Type": "application/json"
    }
});

// Dashboard API
export const getDashboardStats = () =>
    API.get("/dashboard/stats");

// Facilities APIs
export const getFacilities = () =>
    API.get("/facilities");

export const getFacilityById = (id) =>
    API.get(`/facilities/${id}`);

// Inspections APIs
export const getInspections = () =>
    API.get("/inspections");

export const createInspection = (data) =>
    API.post("/inspections", data);

// Complaints APIs
export const getComplaints = () =>
    API.get("/complaints");

export const createComplaint = (data) =>
    API.post("/complaints", data);

export const updateComplaintStatus = (id, status) =>
    API.patch(`/complaints/${id}/status`, { status });

export default API;