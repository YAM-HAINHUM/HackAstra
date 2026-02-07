import axios from 'axios';

const API = axios.create({
  baseURL: '/api'
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me')
};

export const courseAPI = {
  getAll: () => API.get('/courses'),
  getOne: (id) => API.get(`/courses/${id}`),
  create: (data) => API.post('/courses', data),
  update: (id, data) => API.put(`/courses/${id}`, data),
  delete: (id) => API.delete(`/courses/${id}`)
};

export const lessonAPI = {
  getByCourse: (courseId) => API.get(`/lessons/course/${courseId}`),
  getOne: (id) => API.get(`/lessons/${id}`),
  create: (data) => API.post('/lessons', data),
  update: (id, data) => API.put(`/lessons/${id}`, data),
  delete: (id) => API.delete(`/lessons/${id}`)
};

export const quizAPI = {
  getByLesson: (lessonId) => API.get(`/quizzes/lesson/${lessonId}`),
  create: (data) => API.post('/quizzes', data),
  submit: (data) => API.post('/quizzes/submit', data),
  update: (id, data) => API.put(`/quizzes/${id}`, data)
};

export const progressAPI = {
  getAll: () => API.get('/progress/all'),
  getByCourse: (courseId) => API.get(`/progress/${courseId}`),
  update: (data) => API.post('/progress', data),
  updateVideoProgress: (data) => API.post('/progress/video', data),
  submitAssignment: (data) => API.post('/progress/assignment', data)
};

export const analyticsAPI = {
  getStudent: () => API.get('/analytics/student'),
  getMentor: () => API.get('/analytics/mentor'),
  getCourse: (courseId) => API.get(`/analytics/course/${courseId}`)
};

export const recommendationAPI = {
  generate: (courseId) => API.post(`/recommendations/${courseId}/generate`),
  get: (courseId) => API.get(`/recommendations/${courseId}`),
  getAll: () => API.get('/recommendations')
};

export default API;
