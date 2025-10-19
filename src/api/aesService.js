import apiClient from './apiClient';

export const runAesSimulation = async ({ plaintext, key }) => {
  const response = await apiClient.post('/api/aes/simulate', { plaintext, key });
  return response.data;
};

export const runAesDecryption = async ({ ciphertext_hex, key }) => {
  const response = await apiClient.post('/api/aes/simulate-decrypt', { ciphertext_hex, key });
  return response.data;
};
