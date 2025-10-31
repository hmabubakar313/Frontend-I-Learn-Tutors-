import axios from "axios";

const BASE_URL =
  import.meta.env.BACKEND_URL ||
  "https://updateddeploymentnew1-production.up.railway.app";
// export const BASE_URL = "http://localhost:8001";
export const BACKEND_URL = `${BASE_URL}/api`;

// Helper: logout user and redirect to login
function logoutAndRedirect() {
  localStorage.removeItem("ilearnttutors_user");
  // localStorage.removeItem('authToken');
  window.location.href = "/";
}

// Create axios instance
const apiClient = axios.create({
  baseURL: BACKEND_URL,
  timeout: 1209600000, // 2 weeks
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: Attach Bearer token from localStorage
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor: Handle invalid/expired token
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Check for 401 Unauthorized or 403 Forbidden
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      logoutAndRedirect();
    }
    console.error("API Error:", error);
    return Promise.reject(
      error.response ? error.response.data : { detail: "Unknown Error" },
    );
  },
);

// API endpoints
const api = {
  // Auth endpoints
  auth: {
    login: (credentials, config = {}) =>
      apiClient.post("/auth/login", credentials, config),
    register: (userData, config = {}) =>
      apiClient.post("/auth/register", userData, config),
    logout: (config = {}) => apiClient.post("/auth/logout", {}, config),
    resetPassword: (email, config = {}) =>
      apiClient.post("/auth/reset-password", { email }, config),
  },

  // Live tutoring requests
  liveRequests: {
    create: (userId, requestData, config = {}) =>
      apiClient.post(
        "/live-requests",
        { user_id: userId, ...requestData },
        config,
      ),
    getByStudent: (studentId, config = {}) =>
      apiClient.get(`/live-requests/student/${studentId}`, config),
    getAll: (config = {}) => apiClient.get("/live-requests", config),
    update: (requestId, data, config = {}) =>
      apiClient.put(`/live-requests/${requestId}`, data, config),
  },

  // Study materials
  studyMaterials: {
    getAll: (config = {}) => apiClient.get("/study-materials", config),
    getBySubject: (subject, config = {}) =>
      apiClient.get(`/study-materials/subject/${subject}`, config),
    create: (materialData, config = {}) =>
      apiClient.post("/study-materials", materialData, config),
    update: (materialId, data, config = {}) =>
      apiClient.put(`/study-materials/${materialId}`, data, config),
    delete: (materialId, config = {}) =>
      apiClient.delete(`/study-materials/${materialId}`, config),
  },

  // Worksheets
  worksheets: {
    list: (config = {}) => apiClient.get("/worksheets/list", config),
    generate: (data, config = {}) =>
      apiClient.post("/worksheets/generate", data, config),
    preview: (data, config = {}) =>
      apiClient.post("/worksheets/preview", data, config),
  },

  // Payments
  payments: {
    createCheckout: (data, config = {}) =>
      apiClient.post("/payments/create-checkout", data, config),
    createWorksheetPayment: (data, config = {}) =>
      apiClient.post("/payments/create-worksheet-payment", data, config),
    createHomeworkPayment: (data, config = {}) =>
      apiClient.post("/payments/create-homework-payment", data, config),
  },

  // User management
  users: {
    getProfile: (userId, config = {}) =>
      apiClient.get(`/users/${userId}`, config),
    updateProfile: (userId, data, config = {}) =>
      apiClient.put(`/users/${userId}`, data, config),
  },

  // Waiting List Module
  waitingList: {
    submitProfile: (profileData, config = {}) =>
      apiClient.post("/waiting-list/submit", { profile: profileData }, config),
    checkProfile: (email, config = {}) =>
      apiClient.get(`/waiting-list/check/${email}`, config),
    getStats: (config = {}) => apiClient.get("/waiting-list/stats", config),
    getProfiles: (page = 1, pageSize = 10, config = {}) =>
      apiClient.get(
        `/waiting-list/?page=${page}&page_size=${pageSize}`,
        config,
      ),
    getWaitingListUser: () => apiClient.get("/waiting-list/profile"),
    getStudentsWithDisabilities: () =>
      apiClient.get("/waiting-list/students-with-disabilities"),
  },

  // Verification of new users
  verification: {
    submitVerification: (data) => apiClient.post("/verification/submit", data),
    stats: () => apiClient.get("/verification/admin/stats"),
    list: (data) => apiClient.get(`/verification/admin/list`, data),
    detail: (id) => apiClient.get(`/verification/admin/details/${id}`),
    updateStatus: (data) =>
      apiClient.post(`/verification/admin/update-status`, data),
  },

  adminEmailSending: {
    sendEmails: (data) => apiClient.post("/emails/send", data),
    emailsStats: () => apiClient.get("/emails/stats"),
    previewEmailsUsers: (userType) =>
      apiClient.get(`/emails/preview-users/${userType}`),
  },

  // Health check
  health: (config = {}) => apiClient.get("/health", config),
};

export default api;
