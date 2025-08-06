import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useUserProfile, useUserMutations } from '../../hooks/useUsers';
import { Card, Button, Input, LoadingSpinner } from '../../components/ui';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { formatDate } from '../../utils/helpers';

const profileSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  bio: yup.string().max(500, 'Bio must be less than 500 characters'),
  phone: yup.string().matches(/^\+?[\d\s-()]+$/, 'Invalid phone number').optional(),
  location: yup.string().max(100, 'Location must be less than 100 characters').optional(),
});

const ProfileForm = ({ user, onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      bio: user?.bio || '',
      phone: user?.phone || '',
      location: user?.location || '',
    }
  });

  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            {...register('name')}
            error={errors.name?.message}
          />
          
          <Input
            label="Email"
            type="email"
            {...register('email')}
            error={errors.email?.message}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Phone Number"
            {...register('phone')}
            error={errors.phone?.message}
            placeholder="+1 (555) 123-4567"
          />
          
          <Input
            label="Location"
            {...register('location')}
            error={errors.location?.message}
            placeholder="City, Country"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bio
          </label>
          <textarea
            className="form-input min-h-[100px] resize-vertical"
            {...register('bio')}
            placeholder="Tell us about yourself..."
          />
          {errors.bio && (
            <p className="form-error">{errors.bio.message}</p>
          )}
        </div>
        
        <div className="flex justify-end">
          <Button type="submit" loading={loading}>
            Save Changes
          </Button>
        </div>
      </form>
    </Card>
  );
};

const AccountInfo = ({ user }) => {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Details</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">User ID</label>
            <p className="text-gray-900 font-mono text-sm">{user?.id}</p>
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-600">Role</label>
            <p className="text-gray-900 capitalize">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                user?.role === 'admin' 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {user?.role || 'User'}
              </span>
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">Member Since</label>
            <p className="text-gray-900">{formatDate(user?.createdAt)}</p>
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-600">Last Updated</label>
            <p className="text-gray-900">{formatDate(user?.updatedAt)}</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

const SecuritySettings = () => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Security Settings</h2>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div>
            <h3 className="text-sm font-medium text-gray-900">Password</h3>
            <p className="text-sm text-gray-600">Update your password to keep your account secure</p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsChangingPassword(!isChangingPassword)}
          >
            Change Password
          </Button>
        </div>
        
        {isChangingPassword && (
          <div className="p-4 bg-gray-50 rounded-lg space-y-4">
            <Input
              label="Current Password"
              type="password"
              placeholder="Enter current password"
            />
            <Input
              label="New Password"
              type="password"
              placeholder="Enter new password"
            />
            <Input
              label="Confirm New Password"
              type="password"
              placeholder="Confirm new password"
            />
            <div className="flex gap-2">
              <Button size="sm">Update Password</Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsChangingPassword(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
        
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div>
            <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
            <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
          </div>
          <Button variant="outline" size="sm" disabled>
            Coming Soon
          </Button>
        </div>
        
        <div className="flex items-center justify-between py-4">
          <div>
            <h3 className="text-sm font-medium text-gray-900">Login Sessions</h3>
            <p className="text-sm text-gray-600">Manage your active login sessions</p>
          </div>
          <Button variant="outline" size="sm" disabled>
            Manage Sessions
          </Button>
        </div>
      </div>
    </Card>
  );
};

export const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { data: profileData, isLoading } = useUserProfile();
  const { updateProfile } = useUserMutations();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdateProfile = async (formData) => {
    setIsSubmitting(true);
    try {
      const response = await updateProfile.mutateAsync(formData);
      if (response.user) {
        updateUser(response.user);
      }
    } catch (error) {
      // Error is handled by the mutation
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const currentUser = profileData || user;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
        <p className="text-gray-600">Manage your account information and preferences</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <ProfileForm 
            user={currentUser} 
            onSubmit={handleUpdateProfile}
            loading={isSubmitting}
          />
        </div>
        
        <div className="space-y-6">
          <AccountInfo user={currentUser} />
          <SecuritySettings />
        </div>
      </div>
    </div>
  );
};