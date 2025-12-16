import { useState, useCallback } from 'react';
import { roleApi } from '../services/roleApi';
import type { Role } from '../types/role.types';

export const useRoleManagement = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const fetchRoles = useCallback(async (searchTerm: string, page: number, limit: number) => {
    setLoading(true);
    setError('');
    const { data, error: apiError } = await roleApi.getRoles({
      search: searchTerm,
      page,
      limit,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    });

    if (data) {
      setRoles(data.data || []);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        totalItems: data.totalItems,
        itemsPerPage: data.itemsPerPage,
        hasNextPage: data.hasNextPage,
        hasPrevPage: data.hasPrevPage
      });
    } else {
      setError(apiError || 'Failed to fetch roles');
    }
    setLoading(false);
  }, []);

  return { roles, pagination, loading, error, fetchRoles, setRoles };
};
