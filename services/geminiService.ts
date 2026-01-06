import { GoogleGenAI, Type } from "@google/genai";
import { Department } from "../types.ts";

// Helper to get a fresh instance of GenAI client using process.env.API_KEY
const getAi = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthTip = async (): Promise<string> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me a single, short, actionable, and interesting health tip for the day. Max 20 words.",
    });
    return response.text || "Stay hydrated throughout the day!";
  } catch (error) {
    console.error("Failed to fetch health tip", error);
    return "Prioritize sleep for better cognitive function.";
  }
};

export const analyzeSymptoms = async (symptoms: string): Promise<{ department: Department; reasoning: string }> => {
  try {
    const ai = getAi();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these symptoms: "${symptoms}". Suggest the most relevant medical department from this list: ${Object.values(Department).join(', ')}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                department: { 
                  type: Type.STRING,
                  description: "Department name."
                },
                reasoning: { 
                  type: Type.STRING,
                  description: "Brief explanation."
                }
            },
            required: ["department", "reasoning"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty AI response");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Analysis failed", error);
    return {
      department: Department.GENERAL_MEDICINE,
      reasoning: "General consultation is recommended for initial triage."
    };
  }
};

export const chatWithAssistant = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
    try {
        const ai = getAi();
        const chat = ai.chats.create({
            model: 'gemini-3-flash-preview',
            config: {
                systemInstruction: "You are the G.S Neuroscience Digital Assistant. Help users with hospital navigation and appointment booking. Be concise and professional. Do not diagnose or offer medical advice. If asked about symptoms, suggest seeing a specialist."
            }
        });

        const result = await chat.sendMessage({ message });
        return result.text || "I'm sorry, I couldn't process that. Can you rephrase?";
    } catch (error) {
        console.error("Chat error", error);
        return "System temporarily unavailable. Please try again soon.";
    }
}