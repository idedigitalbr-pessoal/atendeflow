import { User, Agent } from '../../types/user';
import { WhatsAppInstance, Conversation, Message } from '../../types/whatsapp';
import { Lead, Pipeline } from '../../types/crm';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    organizationId: 'org-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Admin User',
    email: 'admin@atendeflow.com',
    role: 'admin',
    status: 'online',
    avatar: 'https://picsum.photos/seed/user1/200'
  },
  {
    id: 'user-2',
    organizationId: 'org-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Atendente João',
    email: 'joao@atendeflow.com',
    role: 'agent',
    status: 'online',
    avatar: 'https://picsum.photos/seed/user2/200'
  }
];

export const mockInstances: WhatsAppInstance[] = [
  {
    id: 'inst-1',
    organizationId: 'org-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Suporte Comercial',
    number: '5511999999999',
    status: 'connected'
  },
  {
    id: 'inst-2',
    organizationId: 'org-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Vendas SP',
    number: '5511888888888',
    status: 'disconnected'
  }
];

export const mockLeads: Lead[] = [
  {
    id: 'lead-1',
    organizationId: 'org-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Empresa ABC',
    phone: '5511777777777',
    source: 'WhatsApp',
    pipelineId: 'pipe-1',
    stageId: 'stage-1',
    tags: ['quente', 'empresa'],
    value: 1500
  }
];
