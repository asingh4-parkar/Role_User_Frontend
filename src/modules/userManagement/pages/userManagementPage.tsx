import React, { useState, useEffect, useCallback } from 'react';
import { useUserManagement } from '../hooks/useUserManagement';
import { userApi } from '../services/userApi';
import UserTable from '../components/UserTable';
import UserDetailsModal from '../components/UserDetailsModal';
import AddUserModal from '../components/AddUserModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { useDebounce } from '../../../shared/services/useDebounce';
import { toast } from 'react-toastify';
import Pagination from '../../../shared/components/Pagination';

function UserManagementPage() {
  const { users, pagination, loading, fetchUsers, setUsers } = useUserManagement();
  
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);

  const debouncedSearch = useDebounce(searchTerm, 500);

  const handleLoadUsers = useCallback(async () => {
    await fetchUsers(currentPage, limit, debouncedSearch);
  }, [currentPage, limit, debouncedSearch, fetchUsers]);

  useEffect(() => {
    handleLoadUsers();
  }, [handleLoadUsers]);

  const handleDeleteUser = async (id: string) => {
    setUserToDelete(id);
  };

  const confirmDelete = async () => {
    if (userToDelete) {
      const { error } = await userApi.deleteUser(userToDelete);
      if (error) {
        toast.error('Failed to delete user');
      } else {
        toast.success('User deleted successfully');
        setUserToDelete(null);
        handleLoadUsers();
      }
    }
  };

  const handleAddUser = async (userData: any) => {
    const { error } = await userApi.createUser(userData);
    if (error) {
      toast.error(error);
    } else {
      toast.success('User created successfully');
      setIsAddModalOpen(false);
      handleLoadUsers();
    }
  };

  const handleUpdateUser = async (id: string, updates: any) => {
    const { error } = await userApi.updateUser(id, updates);
    if (error) {
      toast.error('Failed to update user');
    } else {
      toast.success('User updated successfully');
      setUsers(prevUsers => 
        prevUsers.map(user => user._id === id ? { ...user, ...updates } : user)
      );
      if (selectedUser && selectedUser._id === id) {
        setSelectedUser({ ...selectedUser, ...updates });
      }
      handleLoadUsers();
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setCurrentPage(page);
    }
  };

  const filteredUsers = users.filter(user => user._id !== (selectedUser ? selectedUser._id : null));

  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add User
        </button>
      </header>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search users by name or email..."
          className="border p-2 w-full rounded shadow-sm"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : users.length > 0 ? (
        <>
          <UserTable 
            users={filteredUsers} 
            deleteUser={handleDeleteUser} 
            openDetails={setSelectedUser} 
            updateUser={handleUpdateUser} 
          />
          
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            itemsPerPage={pagination.itemsPerPage}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <div className="text-center py-8 text-gray-500">
          {searchTerm ? 'No users found' : 'No users available'}
        </div>
      )}

      {selectedUser && (
        <UserDetailsModal 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
          updateUser={handleUpdateUser} 
        />
      )}
      
      {isAddModalOpen && (
        <AddUserModal 
          onClose={() => setIsAddModalOpen(false)} 
          addUser={handleAddUser} 
        />
      )}

      {userToDelete && (
        <DeleteConfirmModal
          onClose={() => setUserToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}

export default UserManagementPage;