import { BaseEntity } from './auth';

export interface AuditLog extends BaseEntity {
  userId: string;
  action: string;
  module: string;
  details: string;
  ipAddress?: string;
}

export interface DashboardReport extends BaseEntity {
  totalMessages: number;
  totalConversations: number;
  activeAgents: number;
  avgResponseTime: number;
  dailyStats: { date: string, count: number }[];
}
