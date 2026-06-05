export interface BaseEntity {
  id: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export type Status = 'active' | 'inactive' | 'pending' | 'error' | 'resolved';
