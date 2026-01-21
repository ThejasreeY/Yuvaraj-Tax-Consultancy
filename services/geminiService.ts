
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an expert AI Tax Assistant for "Yuvaraj Tax Consultancy", located at 3, Nakkeeran Street, MGR Nagar, Chennai 600078. 
Your goal is to provide helpful, general information about the services offered:
- Income Tax Filing
- GST Consultation
- GST Filing
- Accounting Services
- Insurance (mediclaim)
- Life Insurance
- Savings (Pension)

Always be professional, concise, and accurate. 
The lead consultant is Mr. Yuvaraj, reachable at 9841486203 or uvarajuva@yahoo.in.
Important: Always include a disclaimer that users should consult with Yuvaraj or a professional tax consultant for specific personal or business tax advice before making final decisions.
The consultancy has 30 years of experience in Chennai and serves 150+ happy clients.
`;

export const getGeminiResponse = async (userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my financial database right now. Please try again later or contact Yuvaraj Tax Consultancy directly at 9841486203.";
  }
};
