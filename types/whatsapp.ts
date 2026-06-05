import { BaseEntity } from './auth';

export interface WhatsAppInstance extends BaseEntity {
  name: string;
  number?: string;
  status: 'connected' | 'disconnected' | 'connecting' | 'qrcode';
  qrcode?: string;
  isGroup?: boolean;
}

export interface Conversation extends BaseEntity {
  instanceId: string;
  contactId: string;
  lastMessage?: string;
  unreadCount: number;
  assignedAgentId?: string;
  isGroup: boolean;
  status: 'open' | 'closed' | 'pending';
}

export interface Message extends BaseEntity {
  conversationId: string;
  senderId: string;
  senderName: string;
  body: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location';
  fromMe: boolean;
  timestamp: string;
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
}
