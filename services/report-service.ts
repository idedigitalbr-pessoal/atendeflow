/**
 * Future endpoints:
 * GET /reports
 */

export const reportService = {
  async getReports(filters: any) {
    console.log("Fetching reports with filters:", filters);
    return {
      stats: {
        totalChats: 4520,
        avgResponseTime: "4m 12s",
        avgResolutionTime: "24m",
        totalLeads: 850
      },
      chatsByPeriod: [
        { name: "Seg", value: 450 },
        { name: "Ter", value: 520 },
        { name: "Qua", value: 480 },
        { name: "Qui", value: 610 },
        { name: "Sex", value: 580 },
        { name: "Sab", value: 320 },
        { name: "Dom", value: 150 },
      ],
      leadsByOrigin: [
        { name: "Instagram", value: 400 },
        { name: "Google Ads", value: 300 },
        { name: "Indicacao", value: 200 },
        { name: "Site", value: 150 },
      ],
      funnelConversion: [
        { stage: "Novo", value: 100 },
        { stage: "Contato", value: 80 },
        { stage: "Qualificado", value: 45 },
        { stage: "Proposta", value: 20 },
        { stage: "Ganho", value: 12 },
      ]
    };
  }
};
