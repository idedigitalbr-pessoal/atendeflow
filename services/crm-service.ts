/**
 * Future endpoints:
 * GET /crm/leads
 * POST /crm/leads
 * GET /crm/leads/:id
 * PATCH /crm/leads/:id
 * POST /crm/leads/:id/move-stage
 * POST /crm/leads/:id/tasks
 * POST /crm/leads/:id/notes
 */

export const crmService = {
  async listLeads() {
    // const res = await fetch('/api/crm/leads');
    // return res.json();
    return [];
  },

  async createLead(data: any) {
    console.log("Future POST /crm/leads", data);
    return { success: true, id: Date.now().toString() };
  },

  async updateLead(id: string, data: any) {
    console.log(`Future PATCH /crm/leads/${id}`, data);
    return { success: true };
  },

  async moveLeadStage(id: string, stageId: string, reason?: string, observation?: string) {
    console.log(`Future POST /crm/leads/${id}/move-stage`, { stageId, reason, observation });
    return { success: true };
  },

  async createTask(leadId: string, task: any) {
    console.log(`Future POST /crm/leads/${leadId}/tasks`, task);
    return { success: true };
  },

  async addNote(leadId: string, note: string) {
    console.log(`Future POST /crm/leads/${leadId}/notes`, { note });
    return { success: true };
  }
};
