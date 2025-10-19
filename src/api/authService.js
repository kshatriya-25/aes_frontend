// src/api/authService.js
import apiClient from './apiClient';

export const loginUser = (credentials) => {
  const formData = new URLSearchParams();
  formData.append('username', credentials.username);
  formData.append('password', credentials.password);

  return apiClient.post('/api/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
};

export const getUsers = () => {
  return apiClient.get('/api/users/users/').then(res => res.data);
};

export const createUser = (userData) => {
  return apiClient.post('/api/users/users/', userData).then(res => res.data);
};

export const updateUser = (id, userData) => {
  return apiClient.put(`/api/users/users/${id}`, userData).then(res => res.data);
};

export const deleteUser = (id) => {
  return apiClient.delete(`/api/users/users/${id}`).then(res => res.data);
};
