import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Create WOPI session
 * @param {string} fileId - File identifier
 * @returns {Promise<object>} Session data with viewer URL and access token
 */
export const createWopiSession = async (fileId) => {
  try {
    const response = await api.post('/api/wopi/session', { fileId });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to create session');
  }
};

/**
 * Fetch DOCX file directly for client-side rendering
 * @param {string} fileId - File identifier
 * @param {string} accessToken - Access token
 * @returns {Promise<ArrayBuffer>} File contents
 */
export const fetchDocxFile = async (fileId, accessToken) => {
  try {
    const response = await api.get(`/wopi/files/${fileId}/contents`, {
      params: { access_token: accessToken },
      responseType: 'arraybuffer'
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch document file');
  }
};

/**
 * Health check
 * @returns {Promise<object>} Server health status
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/api/health');
    return response.data;
  } catch (error) {
    throw new Error('Server is not responding');
  }
};

export default api;
