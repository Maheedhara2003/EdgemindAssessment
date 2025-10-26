// MongoDB client for frontend API calls
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const mongoClient = {
  // Generic GET request
  get: async (endpoint: string) => {
    try {
      const response = await axios.get(`${API_BASE_URL}${endpoint}`);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || error.message };
    }
  },

  // Generic POST request
  post: async (endpoint: string, data: any) => {
    try {
      const response = await axios.post(`${API_BASE_URL}${endpoint}`, data);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || error.message };
    }
  },

  // Generic PUT request
  put: async (endpoint: string, data: any) => {
    try {
      const response = await axios.put(`${API_BASE_URL}${endpoint}`, data);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || error.message };
    }
  },

  // Generic DELETE request
  delete: async (endpoint: string) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}${endpoint}`);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || error.message };
    }
  },
};

// Example: Authentication methods
export const auth = {
  signIn: async (email: string, password: string) => {
    return mongoClient.post('/auth/signin', { email, password });
  },
  
  signUp: async (email: string, password: string, userData?: any) => {
    return mongoClient.post('/auth/signup', { email, password, ...userData });
  },
  
  signOut: async () => {
    return mongoClient.post('/auth/signout', {});
  },

  getSession: async () => {
    return mongoClient.get('/auth/session');
  },
};
