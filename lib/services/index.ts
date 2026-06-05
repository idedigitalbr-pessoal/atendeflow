import { mockUsers, mockInstances, mockLeads } from '../mock-data';

export const agentService = {
  list: async () => {
    return mockUsers.filter(u => u.role === 'agent');
  },
  getMe: async () => {
    return mockUsers[0];
  }
};

export const whatsappService = {
  listInstances: async () => [
    { id: '1', name: 'Suporte Geral', phone: '+55 11 99999-9999', status: 'connected', sector: 'Suporte', queue: 'Setor A', lastConnection: '04/06/2026 14:00', totalChats: 1250, msgToday: 85, webhook: true, socket: true },
    { id: '2', name: 'Vendas_Matriz', phone: 'Sem número', status: 'disconnected', sector: 'Comercial', queue: 'Vendas', lastConnection: '04/06/2026 10:30', totalChats: 340, msgToday: 12, webhook: false, socket: false },
    { id: '3', name: 'Atendimento_IA', phone: '+55 11 98888-8888', status: 'connecting', sector: 'Triagem', queue: 'Automação', lastConnection: '04/06/2026 16:30', totalChats: 890, msgToday: 120, webhook: true, socket: true },
  ],
  createInstance: async (data: any) => ({ success: true, id: Math.random().toString() }),
  connectInstance: async (id: string) => ({ success: true, qr: 'https://picsum.photos/seed/qr1/300/300' }),
  disconnectInstance: async (id: string) => ({ success: true }),
  restartInstance: async (id: string) => ({ success: true }),
  syncContacts: async (id: string) => ({ success: true }),
  syncGroups: async (id: string) => ({ success: true }),
};

export const crmService = {
  listLeads: async () => {
    return mockLeads;
  }
};

export const reportService = {
  getDashboardMetrics: async () => {
    return {
      stats: {
        totalToday: 156,
        open: 24,
        waiting: 12,
        finished: 120,
        avgResponseTime: "4m 12s",
        avgResolutionTime: "1h 45m",
        newLeads: 45,
        wonLeads: 8,
        lostLeads: 3,
        onlineAgents: 12,
        connectedInstances: 4,
        receivedMessages: 1250,
        sentMessages: 980,
        monitoredGroups: 15,
        activeBots: 8,
        failureAlerts: 1
      },
      charts: {
        atendimentosPorDia: [
          { day: '01/06', total: 40 },
          { day: '02/06', total: 65 },
          { day: '03/06', total: 45 },
          { day: '04/06', total: 90 },
        ],
        mensagens: [
          { time: '08:00', sent: 120, received: 150 },
          { time: '10:00', sent: 250, received: 300 },
          { time: '12:00', sent: 180, received: 200 },
          { time: '14:00', sent: 300, received: 450 },
          { time: '16:00', sent: 200, received: 280 },
        ],
        leadsOrigem: [
          { name: 'WhatsApp', value: 400 },
          { name: 'Instagram', value: 300 },
          { name: 'Site', value: 200 },
          { name: 'Indicação', value: 100 },
        ],
        atendentesRanking: [
          { name: 'João', score: 98 },
          { name: 'Maria', score: 95 },
          { name: 'Carlos', score: 88 },
          { name: 'Ana', score: 85 },
        ]
      }
    };
  }
};
