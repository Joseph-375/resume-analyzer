import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// ==================== API FUNCTIONS ====================

/**
 * Upload resume PDF and extract text
 * @param {File} file - PDF file from input
 * @returns {Promise} - { success, resumeText, textLength }
 */
export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await apiClient.post('/upload-resume', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  return response.data;
};

/**
 * Analyze resume against job description
 * @param {string} resumeText - Text extracted from resume
 * @param {string} jobDescription - Job description text
 * @param {string} sessionId - Optional session ID for tracking
 * @returns {Promise} - Analysis results with score and skills
 */
export const analyzeResume = async (resumeText, jobDescription, sessionId = null) => {
  const response = await apiClient.post('/analyze', {
    resumeText,
    jobDescription,
    sessionId
  });

  return response.data;
};

/**
 * Get analysis history
 * @param {string} sessionId - Optional session ID to filter by
 * @returns {Promise} - Array of previous analyses
 */
export const getAnalysisHistory = async (sessionId = null) => {
  const response = await apiClient.get('/analysis-history', {
    params: { sessionId }
  });

  return response.data;
};

/**
 * Get detailed analysis by ID
 * @param {string} id - Analysis ID
 * @returns {Promise} - Detailed analysis results
 */
export const getAnalysisDetails = async (id) => {
  const response = await apiClient.get(`/analysis/${id}`);

  return response.data;
};

/**
 * Check server health
 * @returns {Promise} - Server status
 */
export const checkServerHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    return null;
  }
};

export default apiClient;
