import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SpellCheckResult } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-to-prevent-crash' });

const correctionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    correctedText: {
      type: Type.STRING,
      description: "The full text after applying all spelling and grammar corrections."
    },
    corrections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING, description: "The specific word or phrase that was incorrect." },
          correction: { type: Type.STRING, description: "The corrected word or phrase." },
          explanation: { type: Type.STRING, description: "A brief explanation of why this change was made, in English." },
          type: { type: Type.STRING, enum: ['spelling', 'grammar', 'style'] }
        },
        required: ["original", "correction", "explanation", "type"]
      }
    },
    suggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "General suggestions for improving the text's clarity or tone."
    }
  },
  required: ["correctedText", "corrections"]
};

export const checkDhivehiSpelling = async (text: string): Promise<SpellCheckResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Gemini 3 for complex language tasks
      contents: text,
      config: {
        systemInstruction: `You are an expert Dhivehi (Maldivian) language editor and proofreader. 
        Your task is to analyze the provided Dhivehi text for spelling, grammar, and stylistic errors.
        
        Rules:
        1. Maintain the original meaning of the text.
        2. Correct Thaana script spelling errors precisely.
        3. Fix grammatical structure issues natural to Dhivehi.
        4. If the text is perfect, return it as is with an empty corrections array.
        5. Provide explanations for corrections in English.
        6. Return ONLY JSON.`,
        responseMimeType: "application/json",
        responseSchema: correctionSchema,
        temperature: 0.2, // Low temperature for deterministic corrections
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from AI");
    }

    const data = JSON.parse(resultText) as SpellCheckResult;
    return data;
  } catch (error) {
    console.error("Error checking spelling:", error);
    throw error;
  }
};