import api from './api';

// Product API endpoints
export const productAPI = {
  // Get all products with filtering, sorting & pagination
  getProducts: async (params = {}) => {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      category = '', 
      sortBy = 'createdAt', 
      order = 'desc',
      minPrice = '',
      maxPrice = ''
    } = params;
    
    const response = await api.get('/api/v1/products', {
      params: { 
        page, 
        limit, 
        search, 
        category, 
        sortBy, 
        order,
        minPrice,
        maxPrice
      }
    });
    return response.data;
  },

  // Get single product by ID
  getProduct: async (id) => {
    const response = await api.get(`/api/v1/products/${id}`);
    return response.data;
  },

  // Create new product
  createProduct: async (productData) => {
    const response = await api.post('/api/v1/products', productData);
    return response.data;
  },

  // Update product
  updateProduct: async (id, productData) => {
    const response = await api.put(`/api/v1/products/${id}`, productData);
    return response.data;
  },

  // Delete product
  deleteProduct: async (id) => {
    const response = await api.delete(`/api/v1/products/${id}`);
    return response.data;
  },

  // Get all available categories
  getCategories: async () => {
    const response = await api.get('/api/v1/products/categories/list');
    return response.data;
  }
};