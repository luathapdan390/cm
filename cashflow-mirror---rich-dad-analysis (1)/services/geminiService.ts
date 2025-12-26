
import { GoogleGenAI, Type } from "@google/genai";
import { FinancialItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getFinancialInsight(item: FinancialItem) {
  const prompt = `
    Analyze this financial scenario from the perspective of Robert Kiyosaki's 'Rich Dad Poor Dad' philosophy:
    - Item Name: ${item.name}
    - Partner: ${item.partner}
    - User Cashflow: ${item.direction === 'positive' ? 'Inward (Income)' : 'Outward (Expense)'}
    - Monthly Amount: ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.amount)}

    Provide a short, punchy analysis (2-3 paragraphs) in Vietnamese that explains:
    1. Why this is an asset or liability for the user.
    2. Who is actually getting rich in this transaction.
    3. A strategic "Rich Dad" recommendation for this specific item.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Không thể kết nối với chuyên gia tài chính lúc này. Vui lòng thử lại sau.";
  }
}
