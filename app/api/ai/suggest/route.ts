import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { history, context } = await req.json();

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Você é um atendente especializado de um CRM de WhatsApp.
      O contexto do cliente é: ${JSON.stringify(context)}
      O histórico da conversa é: ${JSON.stringify(history)}

      Sugira 3 respostas curtas e profissionais para o atendente enviar.
      Retorne apenas um array JSON de strings, sem formatação markdown.
      Exemplo: ["Resposta 1", "Resposta 2", "Resposta 3"]
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Clean potential markdown from response if AI included it
    const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const suggestions = JSON.parse(jsonStr);

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return NextResponse.json({ suggestions: ["Olá! Como posso ajudar?", "Entendido, vou verificar.", "Um momento por favor."] });
  }
}
