/**
 * Future endpoints:
 * GET /audit-logs
 */

export const auditService = {
  async listLogs(filters: any) {
    console.log("Fetching audit logs with filters:", filters);
    return [
      {
        id: "1",
        date: "2026-06-04 14:30:22",
        user: "Rodrigo Santos",
        profile: "Administrador",
        action: "Login",
        module: "Autenticação",
        ip: "192.168.1.1",
        description: "Login bem sucedido via interface web.",
        status: "success"
      },
      {
        id: "2",
        date: "2026-06-04 14:45:10",
        user: "Alice Silva",
        profile: "Atendente",
        action: "Finalização de Atendimento",
        module: "Chats",
        ip: "192.168.1.45",
        description: "Atendimento #8592 finalizado.",
        status: "success"
      }
    ];
  }
};
