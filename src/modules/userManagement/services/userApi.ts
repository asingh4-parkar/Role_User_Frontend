import api from '../../../shared/services/api';
import type { ApiResponse } from '../../../shared/types/commom.types';
import type { User, CreateUserInput } from '../types/user.types';

// Fixed: Separate object with proper exports
export const userApi = {
  getUsers: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }) => {
    try {
      const response = await api.get<any>('/users', { params });
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to fetch users' };
    }
  },

  createUser: async (userData: CreateUserInput) => {
    try {
      const response = await api.post<ApiResponse<User>>('/users', userData);
      return { data: response.data.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to create user' };
    }
  },

  updateUser: async (id: string, updates: Partial<User>) => {
    try {
      const response = await api.put<ApiResponse<User>>(`/users/${id}`, updates);
      return { data: response.data.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to update user' };
    }
  },

  deleteUser: async (id: string) => {
    try {
      await api.delete(`/users/${id}`);
      return { data: true, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to delete user' };
    }
  },
};