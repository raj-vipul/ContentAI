"use server";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_KEY,
});

export async function generateContent(prompt) {
  try {
    if (!process.env.GOOGLE_GEMINI_KEY) {
      throw new Error("GOOGLE_GEMINI_KEY is missing in environment variables.");
    }

    if (typeof prompt !== "string" || !prompt.trim()) {
      throw new Error("Prompt cannot be empty.");
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt.trim(),
    });

    if (!response.text) {
      throw new Error("Model returned an empty response.");
    }

    return { ok: true, text: response.text };
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      ok: false,
      error: error?.message || "Failed to generate content.",
    };
  }
}
