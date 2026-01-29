
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBusinessAdvice = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) return "Veuillez configurer une clé API pour utiliser l'assistant.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Tu es un coach expert en entrepreneuriat pour le réseau Alumni Fusion Jeunesse. Tes réponses sont concises, encourageantes et axées sur le business.",
        temperature: 0.7,
      },
    });
    return response.text || "Désolé, je n'ai pas pu générer de conseil.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une erreur est survenue lors de la communication avec l'IA.";
  }
};
