/**
 * Future endpoints:
 * GET /ai/providers
 * POST /ai/providers
 * PATCH /ai/providers/:id
 * POST /ai/providers/:id/test
 * GET /ai/assistants
 * POST /ai/assistants
 * POST /ai/suggest-response
 * POST /ai/summarize-conversation
 * POST /ai/classify-lead
 */

export const aiService = {
  async listProviders() {
    return [];
  },

  async createProvider(data: any) {
    console.log("Future POST /ai/providers", data);
    return { success: true };
  },

  async updateProvider(id: string, data: any) {
    console.log(`Future PATCH /ai/providers/${id}`, data);
    return { success: true };
  },

  async testProvider(id: string) {
    console.log(`Future POST /ai/providers/${id}/test`);
    return { success: true, message: "Conexão estabelecida com sucesso!" };
  },

  async listAssistants() {
    return [];
  },

  async generateSuggestion(chatId: string) {
    console.log(`Future POST /ai/suggest-response for ${chatId}`);
    return { text: "Olá! Como posso te ajudar hoje?" };
  },

  async summarizeConversation(chatId: string) {
    console.log(`Future POST /ai/summarize-conversation for ${chatId}`);
    return { summary: "O cliente está interessado em uma cotação para condomínio." };
  },

  async classifyLead(chatId: string) {
    console.log(`Future POST /ai/classify-lead for ${chatId}`);
    return { classification: "quente", confidence: 0.95 };
  }
};
