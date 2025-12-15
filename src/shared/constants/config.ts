export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const ITEMS_PER_PAGE = 10;

export const API_ENDPOINTS = {
  ROLES: '/roles',
  USERS: '/users',
  AUTH: '/auth',
} as const;