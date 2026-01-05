import { onRequest } from "firebase-functions/v2/https";
import { defineString } from "firebase-functions/params";
import type { Request, Response } from "express";

// Define environment parameter for v7
const geminiApiKey = defineString("GEMINI_API_KEY", {
  default: process.env.GEMINI_API_KEY || "",
});

/**
 * Firebase HTTP Function - AI Medicine Assistant
 * Using Firebase Functions v7 with params module
 */
export const askMedicineAI = onRequest(
  {
    cors: true,
    maxInstances: 10,
    region: "us-central1",
  },
  async (req: Request, res: Response) => {
    // CORS Headers
    const origin = req.headers.origin || "*";
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    // Handle OPTIONS preflight
    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    // Only allow POST
    if (req.method !== "POST") {
      res.status(405).send({ error: "Method not allowed" });
      return;
    }

    try {
      // Get API Key from params (v7 way) or fallback to process.env
      const apiKey = geminiApiKey.value() || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.error("GEMINI_API_KEY not found");
        res.status(500).send({ error: "API key not configured" });
        return;
      }

      // Get question from request body
      const { question } = req.body;
      if (!question || typeof question !== "string" || question.trim().length === 0) {
        res.status(400).send({ error: "Question is required" });
        return;
      }

      // Use require for CommonJS compatibility
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { GoogleGenerativeAI } = require("@google/generative-ai");
      
      // Initialize Gemini
      const genAI = new GoogleGenerativeAI(apiKey);
      // Try gemini-pro first (most stable), fallback to gemini-1.5-pro o çalışmıyor
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      // Send message to Gemini and get text response
      const result = await model.generateContent(question.trim());
      const response = await result.response;
      const text = response.text();

      if (!text || text.trim().length === 0) {
        throw new Error("Empty response from Gemini");
      }

      // Return text response
      res.status(200).send({ answer: text });
    } catch (error: any) {
      console.error("askMedicineAI Error:", error);
      const errorMessage = error?.message || "Failed to get AI response";
      res.status(500).send({ error: errorMessage });
    }
  }
);
