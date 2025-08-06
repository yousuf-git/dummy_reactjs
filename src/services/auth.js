import api from './api';

// Auth API endpoints
export const authAPI = {
  // Register new user
  register: async (userData) => {
    // Filter out confirmPassword field before sending to backend
    const { confirmPassword, ...registrationData } = userData;
    const response = await api.post('/api/v1/users/register', registrationData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post('/api/v1/users/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

// User API endpoints
export const userAPI = {
  // Get current user profile
  getProfile: async () => {
    const response = await api.get('/api/v1/users/profile');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put('/api/v1/users/profile', profileData);
    // Update local storage with new user data
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  // Get all users (Admin only)
  getAllUsers: async (params = {}) => {
    const { page = 1, limit = 10, search = '' } = params;
    const response = await api.get('/api/v1/users', {
      params: { page, limit, search }
    });
    return response.data;
  }
};

// Health check
export const healthAPI = {
  check: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};