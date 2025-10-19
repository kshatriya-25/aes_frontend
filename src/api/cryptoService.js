import apiClient from './apiClient';

// Helper function to extract filename from Content-Disposition header
const getFilenameFromHeader = (header) => {
  if (!header) return null;
  const match = header.match(/filename="?([^"]+)"?/);
  return match ? match[1] : null;
};

export const processFile = async ({ file, password, mode }) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('password', password);

  const endpoint = mode === 'encrypt' ? '/api/file-crypto/encrypt' : '/api/file-crypto/decrypt';

  const response = await apiClient.post(endpoint, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    responseType: 'blob', // Important: tells axios to handle the response as a file
  });

  const filename = getFilenameFromHeader(response.headers['content-disposition']);
  
  // Create a Blob from the response data
  const blob = new Blob([response.data], { type: 'application/octet-stream' });
  
  return { blob, filename };
};