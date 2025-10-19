import apiClient from './apiClient';

export const runAesSimulation = async ({ plaintext, key }) => {
  const response = await apiClient.post('/api/aes/simulate', { plaintext, key });
  return response.data;
};