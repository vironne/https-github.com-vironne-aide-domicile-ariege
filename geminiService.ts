
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getAssistantResponse = async (prompt: string, context: string) => {
  if (!API_KEY) return "Veuillez configurer votre clé API pour tester l'assistant.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `Tu es un assistant IA bienveillant conçu pour les équipes d'aide à domicile. 
        Ton ton est calme, rassurant, professionnel et empathique.
        Ton objectif est de réduire le stress de l'utilisateur.
        Contexte actuel : ${context}. 
        Réponds de manière concise (max 3-4 phrases) et structurée.`,
        temperature: 0.7,
      },
    });

    return response.text || "Désolé, je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une erreur est survenue lors de la communication avec l'assistant.";
  }
};
