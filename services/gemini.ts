
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini with the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRDMSInsights = async (dashboardData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        作为一名资深研发管理顾问，请基于以下RDMS系统实时看板数据提供一段简明扼要的深度洞察（200字以内）：
        数据摘要: ${JSON.stringify(dashboardData)}
        要求：
        1. 评价经费支出进度。
        2. 识别潜在的IP产出瓶颈。
        3. 对在研项目风险给出一条建设性建议。
      `,
    });
    return response.text || "暂无AI洞察";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "无法获取AI建议，请检查配置。";
  }
};