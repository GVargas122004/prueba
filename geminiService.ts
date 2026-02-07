
import { GoogleGenAI } from "@google/genai";

export async function getMotivationalQuote(userGoal: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres un coach de voleibol motivador. Genera una frase corta e inspiradora (máximo 20 palabras) en español para alguien cuyo objetivo es: ${userGoal}. Usa lenguaje deportivo y dinámico.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text?.trim() || "¡El éxito está en el siguiente salto!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "¡Entrena duro, juega con Flow!";
  }
}
