import React, { useEffect, useState } from 'react';
import { useRoleManagement } from '../hooks/useRoleManagement';
import { roleApi } from '../services/roleApi';
import RoleModal from '../components/RoleModal';
import RoleInfoModal from '../components/RoleInfoModal';
import RoleList from '../components/RoleList';
import SearchFilterBar from '../components/SearchFilterBar';
import Pagination from '../../../shared/components/Pagination';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import { permissionsMap } from '../../../shared/utils/permissions';
import { useDebounce } from '../../../shared/services/useDebounce';
import { FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const RoleManagementPage: React.FC = () => {
  const { roles, pagination, loading, fetchRoles, setRoles } = useRoleManagement();
  
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editRoleId, setEditRoleId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [roleToDelete, setRoleToDelete] = useState<string[]>([]);
  const [roleNamesToDelete, setRoleNamesToDelete] = useState<string[]>([]);
  const [selectedRoleForInfo, setSelectedRoleForInfo] = useState<any>(null);
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);

  const debouncedSearch = useDebounce(searchTerm, 500);

  // FIX: Separate effect for search changes
  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when search changes
  }, [debouncedSearch]);

  // FIX: Fetch when any dependency changes
  useEffect(() => {
    fetchRoles(debouncedSearch, currentPage, limit);
  }, [debouncedSearch, currentPage, limit, fetchRoles]);

  const resetFormState = () => {
    setName('');
    setDescription('');
    setSelectedPermissions([]);
    setIsEditMode(false);
    setEditRoleId(null);
    setErrorMessage('');
  };

  const handleCreateOrUpdateRole = async () => {
    if (!name || selectedPermissions.length === 0) {
      setErrorMessage('Please enter role name and select permissions');
      return;
    }

    const { error } = isEditMode && editRoleId
      ? await roleApi.updateRole(editRoleId, name, description, selectedPermissions)
      : await roleApi.createRole(name, description, selectedPermissions);

    if (error) {
      setErrorMessage(error);
      return;
    }

    toast.success(isEditMode ? 'Role updated successfully' : 'Role created successfully');
    resetFormState();
    setShowModal(false);
    fetchRoles(debouncedSearch, currentPage, limit);
  };

  const togglePermission = (code: number) => {
    setSelectedPermissions(prev => {
      let updated = [...prev];

      if (code === permissionsMap.all) {
        updated = prev.includes(code) ? [] : Object.values(permissionsMap);
      } else {
        updated = updated.includes(code)
          ? updated.filter(p => p !== code)
          : [...updated, code];

        const individualPermissions = Object.entries(permissionsMap)
          .filter(([key]) => key !== 'all')
          .map(([, value]) => value);

        const allSelected = individualPermissions.every(p => updated.includes(p));

        if (allSelected && !updated.includes(permissionsMap.all)) {
          updated.push(permissionsMap.all);
        } else if (!allSelected) {
          updated = updated.filter(p => p !== permissionsMap.all);
        }
      }

      return updated;
    });
  };

  const handleEditClick = (roleId: string) => {
    const role = roles.find(r => r._id === roleId);
    if (role) {
      setName(role.name);
      setDescription(role.description || '');
      setSelectedPermissions(role.permissions);
      setIsEditMode(true);
      setEditRoleId(role._id);
      setShowModal(true);
    }
  };

  const handleInfoClick = (roleId: string) => {
    const role = roles.find(r => r._id === roleId);
    if (role) {
      setSelectedRoleForInfo(role);
      setShowInfoModal(true);
    }
  };

  const handleDeleteClick = (roleIds: string[]) => {
    const rolesToDelete = roles.filter(r => roleIds.includes(r._id));
    if (rolesToDelete.length > 0) {
      setRoleToDelete(roleIds);
      setRoleNamesToDelete(rolesToDelete.map(r => r.name));
      setShowDeleteModal(true);
    }
  };

  const confirmDelete = async () => {
    if (roleToDelete.length > 0) {
      const deletePromises = roleToDelete.map(id => roleApi.deleteRole(id));
      const results = await Promise.all(deletePromises);
      
      const errors = results.filter(r => r.error);
      if (errors.length > 0) {
        toast.error(`Failed to delete ${errors.length} role(s)`);
        setErrorMessage(`Failed to delete ${errors.length} role(s)`);
      } else {
        toast.success('Role(s) deleted successfully');
      }
      
      const remainingRolesOnCurrentPage = roles.length - roleToDelete.length;
      const shouldGoToPreviousPage = (remainingRolesOnCurrentPage === 0 && currentPage > 1);
      
      if (shouldGoToPreviousPage) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchRoles(debouncedSearch, currentPage, limit);
      }
      
      setShowDeleteModal(false);
      setRoleToDelete([]);
      setRoleNamesToDelete([]);
      setSelectedRoleIds([]);
    }
  };

  const handleSelectRole = (roleId: string) => {
    setSelectedRoleIds(prev =>
      prev.includes(roleId) ? prev.filter(id => id !== roleId) : [...prev, roleId]
    );
  };

  const handleSelectAll = () => {
    const allSelected = roles.length > 0 && selectedRoleIds.length === roles.length;
    setSelectedRoleIds(allSelected ? [] : roles.map(role => role._id));
  };

  const handleBulkDelete = () => {
    if (selectedRoleIds.length > 0) {
      handleDeleteClick(selectedRoleIds);
    }
  };

  const handleModalClose = () => {
    resetFormState();
    setShowModal(false);
  };

  const handleAddRoleClick = () => {
    resetFormState();
    setShowModal(true);
  };

  const handleSearchClear = () => {
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Role Management</h2>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleAddRoleClick}
        >
          + Add Role
        </button>
      </div>

      <SearchFilterBar
        searchTerm={searchTerm}
        resultCount={pagination.totalItems}
        onSearchChange={setSearchTerm}
        onClear={handleSearchClear}
      />

      {selectedRoleIds.length > 0 && (
        <div className="mb-4 flex justify-end">
          <button
            onClick={handleBulkDelete}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 border border-red-300 transition font-medium flex items-center gap-2"
          >
            Delete Selected ({selectedRoleIds.length})
          </button>
        </div>
      )}

      {showModal && (
        <RoleModal
          isEditMode={isEditMode}
          name={name}
          description={description}
          selectedPermissions={selectedPermissions}
          errorMessage={errorMessage}
          onClose={handleModalClose}
          onSave={handleCreateOrUpdateRole}
          onNameChange={setName}
          onDescriptionChange={setDescription}
          onTogglePermission={togglePermission}
        />
      )}

      {showInfoModal && selectedRoleForInfo && (
        <RoleInfoModal
          role={selectedRoleForInfo}
          onClose={() => {
            setShowInfoModal(false);
            setSelectedRoleForInfo(null);
          }}
        />
      )}

      {showDeleteModal && (
        <DeleteConfirmationModal
          roleNames={roleNamesToDelete}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
        />
      )}

      {loading ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-500 text-lg">Loading...</p>
        </div>
      ) : roles.length > 0 ? (
        <>
          <RoleList
            roles={roles}
            selectedRoleIds={selectedRoleIds}
            onEdit={handleEditClick}
            onDelete={(id) => handleDeleteClick([id])}
            onSelectRole={handleSelectRole}
            onSelectAll={handleSelectAll}
            onInfo={handleInfoClick}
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
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-500 text-lg">
            {searchTerm ? 'No roles found matching your search' : 'No roles available'}
          </p>
        </div>
      )}
    </div>
  );
};

export default RoleManagementPage;