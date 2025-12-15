import React from 'react';
import { FaTrash, FaEdit, FaInfoCircle } from 'react-icons/fa';
import { permissionsMap, formatPermissionName } from '../../../shared/utils/permissions';

interface RoleCardProps {
  role: { _id: string; name: string; description?: string; permissions: number[] };
  isSelected: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onSelect: () => void;
  onInfo: () => void;
}

const RoleCard: React.FC<RoleCardProps> = ({ 
  role, 
  isSelected, 
  onEdit, 
  onDelete, 
  onSelect,
  onInfo
}) => {
  const permissionNames = role.permissions
    .filter((code: number) => code !== permissionsMap.all)
    .map((code: number) => {
      const key = Object.keys(permissionsMap).find((k: string) => permissionsMap[k] === code);
      return key ? formatPermissionName(key) : '';
    })
    .filter((name: string) => Boolean(name))
    .join(', ');

  const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <tr className={`hover:bg-gray-50 transition ${isSelected ? 'bg-blue-50' : ''}`}>
      <td className="px-6 py-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="w-4 h-4 cursor-pointer accent-blue-600"
        />
      </td>

      <td className="px-6 py-4">
        <span className="text-gray-800 font-medium">
          {truncateText(role.name, 30)}
        </span>
      </td>

      <td className="px-6 py-4">
        <span className="text-gray-600">
          {role.description ? truncateText(role.description, 50) : '-'}
        </span>
      </td>

      <td className="px-6 py-4">
        <span className="text-gray-600">
          {truncateText(permissionNames || '-', 60)}
        </span>
      </td>

      <td className="px-6 py-4 text-center">
        <button 
          onClick={onInfo} 
          className="text-gray-600 hover:text-blue-800 transition p-1"
        >
          <FaInfoCircle size={18} />
        </button>
      </td>

      <td className="px-6 py-4 text-center">
        <button 
          onClick={onEdit} 
          className="text-blue-600 hover:text-blue-800 transition p-1"
        >
          <FaEdit size={16} />
        </button>
      </td>

      <td className="px-6 py-4 text-center">
        <button 
          onClick={onDelete} 
          className="text-gray-500 hover:text-red-600 transition p-1"
        >
          <FaTrash size={16} />
        </button>
      </td>
    </tr>
  );
};

export default RoleCard;