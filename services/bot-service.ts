/**
 * Future endpoints:
 * GET /bots
 * POST /bots
 * PATCH /bots/:id
 * PATCH /bots/:id/toggle
 * GET /bots/:id/flow
 * PATCH /bots/:id/flow
 */

export const botService = {
  async listBots() {
    return [];
  },

  async createBot(data: any) {
    console.log("Future POST /bots", data);
    return { success: true, id: Date.now().toString() };
  },

  async updateBot(id: string, data: any) {
    console.log(`Future PATCH /bots/${id}`, data);
    return { success: true };
  },

  async toggleBot(id: string) {
    console.log(`Future PATCH /bots/${id}/toggle`);
    return { success: true };
  },

  async getFlow(botId: string) {
    return { nodes: [], edges: [] };
  },

  async updateFlow(botId: string, flow: any) {
    console.log(`Future PATCH /bots/${botId}/flow`, flow);
    return { success: true };
  }
};
