import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productAPI } from '../services/products';
import toast from 'react-hot-toast';

// Custom hook for products with filtering and pagination
export const useProducts = (filters = {}) => {
  const [params, setParams] = useState({
    page: 1,
    limit: 12,
    search: '',
    category: '',
    sortBy: 'createdAt',
    order: 'desc',
    minPrice: '',
    maxPrice: '',
    ...filters
  });

  const {
    data,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['products', params],
    queryFn: () => productAPI.getProducts(params),
    keepPreviousData: true
  });

  const updateFilters = useCallback((newFilters) => {
    setParams(prev => ({
      ...prev,
      ...newFilters,
      page: newFilters.page || 1 // Reset to page 1 when filters change
    }));
  }, []);

  return {
    products: data?.products || [],
    pagination: data?.pagination || {},
    isLoading,
    error,
    refetch,
    filters: params,
    updateFilters
  };
};

// Custom hook for single product
export const useProduct = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productAPI.getProduct(id),
    enabled: !!id
  });
};

// Custom hook for product categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: productAPI.getCategories,
    staleTime: 5 * 60 * 1000 // 5 minutes
  });
};

// Custom hook for product mutations
export const useProductMutations = () => {
  const queryClient = useQueryClient();

  const createProduct = useMutation({
    mutationFn: productAPI.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      toast.success('Product created successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create product');
    }
  });

  const updateProduct = useMutation({
    mutationFn: ({ id, ...data }) => productAPI.updateProduct(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries(['products']);
      queryClient.invalidateQueries(['product', variables.id]);
      toast.success('Product updated successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update product');
    }
  });

  const deleteProduct = useMutation({
    mutationFn: productAPI.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      toast.success('Product deleted successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete product');
    }
  });

  return {
    createProduct,
    updateProduct,
    deleteProduct
  };
};