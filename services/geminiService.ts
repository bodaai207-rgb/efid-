import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: process.env.API_KEY is assumed to be available as per instructions.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateMarketingCaption = async (topic: string): Promise<string> => {
  if (!apiKey) return "عذراً، خدمة الذكاء الاصطناعي غير متوفرة حالياً (API Key missing).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `اكتب نص تسويقي إبداعي وجذاب وقصير (لا يزيد عن 50 كلمة) لشركة عقارات فاخرة تدعى EFID Developments عن الموضوع التالي: ${topic}. استخدم اللغة العربية الفصحى بأسلوب راقي.`,
    });
    return response.text || "لم يتم إنشاء نص.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي.";
  }
};

export const askAssistant = async (question: string): Promise<string> => {
  if (!apiKey) return "المساعد الذكي غير مفعل.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `أنت مساعد ذكي لشركة EFID Developments العقارية. أجب بأسلوب مهني ومختصر على السؤال التالي: ${question}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Speed over depth for chat
      }
    });
    return response.text || "لا توجد إجابة.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ تقني.";
  }
};
