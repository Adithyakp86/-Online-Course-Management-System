import axios from 'axios';

const API_URL = 'http://localhost:3003/api';

export const courseAPI = {
  getAll: () => axios.get(`${API_URL}/courses`),
  getById: (id) => axios.get(`${API_URL}/courses/${id}`),
  create: (data) => axios.post(`${API_URL}/courses`, data),
  update: (id, data) => axios.put(`${API_URL}/courses/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/courses/${id}`)
};

export const studentAPI = {
  getAll: () => axios.get(`${API_URL}/students`),
  getById: (id) => axios.get(`${API_URL}/students/${id}`),
  create: (data) => axios.post(`${API_URL}/students`, data),
  update: (id, data) => axios.put(`${API_URL}/students/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/students/${id}`)
};
