export interface Role {
  _id: string;
  name: string;
  description?: string; 
  permissions: number[];
  createdAt?: string;
  updatedAt?: string;
}