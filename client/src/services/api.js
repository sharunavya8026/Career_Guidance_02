import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginStudent = (payload) => api.post('/auth/login', payload);
export const registerStudent = (payload) => api.post('/auth/register', payload);
export const forgotStudentPassword = (payload) => api.post('/auth/forgot-password', payload);
export const resetStudentPassword = (payload) => api.post('/auth/reset-password', payload);
export const getProfile = () => api.get('/students/me');
export const updateProfile = (payload) => api.put('/students/profile', payload);
export const getRecommendations = (payload) => api.post('/recommendations', payload);
export const getColleges = () => api.get('/colleges');
export const getCourses = () => api.get('/courses');
export const getScholarships = () => api.get('/scholarships');
export const getNews = () => api.get('/news');
export const getNotifications = () => api.get('/notifications');
export const getAdminAnalytics = () => api.get('/admin/analytics');

export default api;
