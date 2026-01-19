
import { GoogleGenAI, Type } from "@google/genai";
import { SurveyEntry, ActionPlan } from "../types";

export const generateActionPlan = async (entries: SurveyEntry[]): Promise<ActionPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const comments = entries.map(e => `- ${e.comment}`).join('\n');
  const moodAvg = entries.reduce((acc, curr) => acc + curr.mood, 0) / entries.length;

  const prompt = `
    Analyze the following employee feedback comments and their overall average mood rating (${moodAvg.toFixed(1)}/5).
    Create a concise 3-point action plan for management to improve company culture and address specific concerns.
    
    Feedback:
    ${comments}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            points: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: "A specific action point for management."
              },
              description: "An array of exactly 3 action points."
            }
          },
          required: ["points"]
        }
      }
    });

    const result = JSON.parse(response.text || '{"points": []}');
    return result as ActionPlan;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate action plan. Please try again later.");
  }
};
