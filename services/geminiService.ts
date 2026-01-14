
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiCarResponse } from "../types";

const SYSTEM_INSTRUCTION = `
You are a world-class automotive expert. Your task is to identify the car brand, model, and year from an image. 
Provide a brief but professional description of the car and its key performance specifications.
Return the data in a clean JSON format. If you are unsure, provide your best guess based on visible features.
If no car is detected, return null values for the fields.
`;

export async function identifyCar(base64Image: string): Promise<GeminiCarResponse | null> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
          { text: "What car is this? Provide details in JSON format." }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brand: { type: Type.STRING },
            model: { type: Type.STRING },
            year: { type: Type.STRING },
            description: { type: Type.STRING },
            acceleration: { type: Type.STRING, description: "0-100km/h time" },
            topSpeed: { type: Type.STRING },
            engine: { type: Type.STRING },
            power: { type: Type.STRING },
          },
          required: ["brand", "model", "year", "description"]
        }
      }
    });

    if (!response.text) return null;
    return JSON.parse(response.text.trim()) as GeminiCarResponse;
  } catch (error) {
    console.error("Gemini Recognition Error:", error);
    return null;
  }
}
