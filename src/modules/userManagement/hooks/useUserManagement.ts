import { useState, useCallback } from 'react';
import { userApi } from '../services/userApi';
import type { User } from '../types/user.types';

export const useUserManagement = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const fetchUsers = useCallback(async (page: number, limit: number, search: string) => {
    setLoading(true);
    setError('');
    const { data, error: apiError } = await userApi.getUsers({ page, limit, search });

    if (data) {
      setUsers(data.data || []);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        totalItems: data.totalUsers,
        itemsPerPage: limit
      });
    } else {
      setError(apiError || 'Failed to fetch users');
    }
    setLoading(false);
  }, []);

  return { users, pagination, loading, error, fetchUsers, setUsers };
};