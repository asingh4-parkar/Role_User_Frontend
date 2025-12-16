import { useState, useEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
// import { toast } from 'react-toastify';
import { FaTimes } from 'react-icons/fa';
import { roleApi } from '../../roleManagement/services/roleApi';

interface Role {
  _id: string;
  name: string;
  description?: string;
  permissions: number[];
}

interface AddUserModalProps {
  onClose: () => void;
  addUser: (userData: any) => void;
}

function AddUserModal({ onClose, addUser }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    status: 'available' as 'available' | 'not available',
    photoUrl: '',
  });

  const [roles, setRoles] = useState<Role[]>([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [rolesError, setRolesError] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    photoUrl: '',
    role: '',
  });

  // FIX: Fetch roles when modal opens
  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoadingRoles(true);
    setRolesError('');
    try {
      const { data, error } = await roleApi.getRoles({
        limit: 10, // Get all roles
        page: 1,
      });

      if (data && data.data ) {
        setRoles(data.data);
      } else if (error) {
        setRolesError('Failed to load roles');
        console.error('Error fetching roles:', error);
      }
    } catch (err) {
      setRolesError('Failed to load roles');
      console.error('Error fetching roles:', err);
    } finally {
      setLoadingRoles(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', password: '', photoUrl: '', role: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
      isValid = false;
    } else if (formData.name.trim().length < 2 || formData.name.trim().length > 50) {
      newErrors.name = 'Name must be between 2 and 50 characters.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format.';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
      isValid = false;
    }

    // FIX: Validate role is selected
    if (!formData.role) {
      newErrors.role = 'Please select a role.';
      isValid = false;
    }

    if (formData.photoUrl.trim() && !/^https?:\/\/.+/.test(formData.photoUrl)) {
      newErrors.photoUrl = 'Invalid URL format.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      addUser(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add New User</h2>
          <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FaTimes size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className={`border p-2 w-full rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`} />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" className={`border p-2 w-full rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password" className={`border p-2 w-full rounded ${errors.password ? 'border-red-500' : 'border-gray-300'}`} />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          
          <div>
            <input name="photoUrl" value={formData.photoUrl} onChange={handleChange} placeholder="Photo URL (Optional)" className={`border p-2 w-full rounded ${errors.photoUrl ? 'border-red-500' : 'border-gray-300'}`} />
            {errors.photoUrl && <p className="text-red-500 text-xs mt-1">{errors.photoUrl}</p>}
          </div>

          {/* FIX: Dynamic role dropdown */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Role</label>
            {loadingRoles ? (
              <div className="border p-2 w-full rounded bg-gray-100 text-gray-500">
                Loading roles...
              </div>
            ) : rolesError ? (
              <div className="border p-2 w-full rounded bg-red-100 text-red-700">
                {rolesError}
              </div>
            ) : (
              <>
                <select 
                  name="role" 
                  value={formData.role} 
                  onChange={handleChange} 
                  className={`border p-2 w-full rounded ${errors.role ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select a role</option>
                  {roles.map(role => (
                    <option key={role._id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
                {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
              </>
            )}
          </div>

          <select name="status" value={formData.status} onChange={handleChange} className="border p-2 w-full rounded border-gray-300">
            <option value="available">Available</option>
            <option value="not available">Not Available</option>
          </select>

          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">Cancel</button>
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Add User</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;