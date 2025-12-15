import api from '../../../shared/services/api';
import type { ApiResponse, PaginationResponse } from '../../../shared/types/commom.types';
import type { Role } from '../types/role.types';

export const roleApi = {
  getRoles: async (params?: {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) => {
    try {
      const response = await api.get<ApiResponse<PaginationResponse<Role>>>('/roles', { params });
      return { data: response.data.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to fetch roles' };
    }
  },

  createRole: async (name: string, description: string, permissions: number[]) => {
    try {
      const response = await api.post<ApiResponse<Role>>('/roles', { name, description, permissions });
      return { data: response.data.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to create role' };
    }
  },

  updateRole: async (id: string, name: string, description: string, permissions: number[]) => {
    try {
      const response = await api.put<ApiResponse<Role>>(`/roles/${id}`, { name, description, permissions });
      return { data: response.data.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to update role' };
    }
  },

  deleteRole: async (id: string) => {
    try {
      await api.delete(`/roles/${id}`);
      return { data: true, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to delete role' };
    }
  },
};