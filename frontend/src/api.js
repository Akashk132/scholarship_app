import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const authAPI = axios.create({
  baseURL: `${API_URL}/auth`,
});

export const scholarshipsAPI = axios.create({
  baseURL: `${API_URL}/scholarships`,
});

export const adminAPI = axios.create({
  baseURL: `${API_URL}/admin`,
});

// Add token to requests
[authAPI, scholarshipsAPI, adminAPI].forEach((api) => {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
});

export default {
  // Auth endpoints
  register: (data) => authAPI.post('/register', data),
  registerAdmin: (data) => authAPI.post('/register/admin', data),
  login: (data) => authAPI.post('/login', data),
  getCurrentUser: () => authAPI.get('/me'),
  updateUser: (data) => authAPI.put('/me', data),

  // Scholarship endpoints
  getAllScholarships: (filters = {}) => scholarshipsAPI.get('/', { params: filters }),
  getFeaturedScholarships: () => scholarshipsAPI.get('/featured'),
  getScholarshipById: (id) => scholarshipsAPI.get(`/${id}`),
  applyForScholarship: (id) => scholarshipsAPI.post(`/${id}/apply`),
  getUserAppliedScholarships: () => scholarshipsAPI.get('/applied'),

  // Admin endpoints
  getDashboardStats: () => adminAPI.get('/dashboard/stats'),
  getAllApplications: (status) => adminAPI.get('/applications', { params: { status } }),
  getScholarshipApplications: (scholarshipId) => adminAPI.get(`/scholarships/${scholarshipId}/applications`),
  reviewApplication: (data) => adminAPI.post('/applications/review', data),
  createScholarship: (data) => scholarshipsAPI.post('/', data),
  updateScholarship: (id, data) => scholarshipsAPI.put(`/${id}`, data),
  deleteScholarship: (id) => scholarshipsAPI.delete(`/${id}`),
};

