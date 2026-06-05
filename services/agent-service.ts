/**
 * Future endpoints:
 * GET /agents
 * POST /agents
 * PATCH /agents/:id
 * PATCH /agents/:id/disable
 */

export const agentService = {
  async list() {
    // const res = await fetch('/api/agents');
    // return res.json();
    return [];
  },

  async create(data: any) {
    console.log("Future POST /agents", data);
    return { success: true };
  },

  async update(id: string, data: any) {
    console.log(`Future PATCH /agents/${id}`, data);
    return { success: true };
  },

  async disable(id: string) {
    console.log(`Future PATCH /agents/${id}/disable`);
    return { success: true };
  }
};
