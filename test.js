import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const res = await client.models.generateContent({
  model: "gemini-2.5-flash",
  contents: "Say hello",
});

console.log(res.text);
