import type { Role } from '../../../shared/types/commom.types';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  status: 'available' | 'not available';
  photoUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserInput extends Omit<User, '_id' | 'createdAt' | 'updatedAt'> {
  password: string;
}