import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userAPI } from '../services/auth';
import toast from 'react-hot-toast';

// Custom hook for user profile
export const useUserProfile = () => {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: userAPI.getProfile,
    staleTime: 5 * 60 * 1000 // 5 minutes
  });
};

// Custom hook for all users (Admin only)
export const useUsers = (params = {}) => {
  const queryParams = {
    page: 1,
    limit: 10,
    search: '',
    ...params
  };

  return useQuery({
    queryKey: ['users', queryParams],
    queryFn: () => userAPI.getAllUsers(queryParams),
    keepPreviousData: true
  });
};

// Custom hook for user mutations
export const useUserMutations = () => {
  const queryClient = useQueryClient();

  const updateProfile = useMutation({
    mutationFn: userAPI.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      toast.success('Profile updated successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  });

  return {
    updateProfile
  };
};