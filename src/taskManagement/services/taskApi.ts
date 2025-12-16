import axios from 'axios';
import type { Task, CreateTaskDTO, TaskFilters } from '../types/task.types';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/tasks',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const taskApi = {
  // Get all tasks with filters
  getTasks: async (filters?: TaskFilters) => {
    try {
      const response = await api.get<any>('/', { params: filters });
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to fetch tasks' };
    }
  },

  // Get single task
  getTaskById: async (id: string) => {
    try {
      const response = await api.get<any>(`/${id}`);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to fetch task' };
    }
  },

  // Create task
  createTask: async (taskData: CreateTaskDTO) => {
    try {
      const response = await api.post<any>('/', taskData);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to create task' };
    }
  },

  // Update task
  updateTask: async (id: string, updates: Partial<CreateTaskDTO>) => {
    try {
      const response = await api.put<any>(`/${id}`, updates);
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to update task' };
    }
  },

  // Delete task
  deleteTask: async (id: string) => {
    try {
      await api.delete(`/${id}`);
      return { data: true, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to delete task' };
    }
  },

  // Bulk update status (for drag and drop)
  bulkUpdateStatus: async (updates: Array<{ id: string; status: string }>) => {
    try {
      const response = await api.post<any>('/bulk-update', { updates });
      return { data: response.data, error: null };
    } catch (error: any) {
      return { data: null, error: error.response?.data?.message || 'Failed to bulk update' };
    }
  },
};