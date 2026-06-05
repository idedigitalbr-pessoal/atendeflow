import { BaseEntity } from './auth';

export type UserRole = 'admin' | 'agent' | 'supervisor';

export interface User extends BaseEntity {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status: 'online' | 'offline' | 'busy';
}

export interface Agent extends User {
  departments: string[];
  maxChats: number;
  currentChats: number;
}
