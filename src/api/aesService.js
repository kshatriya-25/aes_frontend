// src/api/aesService.js
import apiClient from './apiClient';

export const simulateAes = (plaintext, key) => {
  return apiClient.post('/api/aes/simulate', { plaintext, key });
};