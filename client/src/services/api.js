import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api'
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (credentials) => API.post('/auth/login', credentials);

export const getArticles = (params) => API.get('/articles', { params });
export const getArticle = (slug) => API.get(`/articles/${slug}`);
export const createArticle = (data) => API.post('/articles', data);
export const updateArticle = (id, data) => API.put(`/articles/${id}`, data);
export const deleteArticle = (id) => API.delete(`/articles/${id}`);

export const getCategories = () => API.get('/categories');
export const createCategory = (data) => API.post('/categories', data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

export const IMAGE_BASE = 'http://localhost:5001';

export default API;
