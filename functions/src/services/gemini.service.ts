import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Gemini AI Service
 * Google Gemini API ile iletişim kurar
 */
export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is required");
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
  }

  /**
   * Kullanıcı mesajını Gemini'ye gönderir ve text response alır
   * @param message - Kullanıcının mesajı
   * @returns Gemini'den gelen text cevabı
   */
  async ask(message: string): Promise<string> {
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      throw new Error("Message is required and must be a non-empty string");
    }

    try {
      const result = await this.model.generateContent(message.trim());
      const response = await result.response;
      const text = response.text();
      
      if (!text || text.trim().length === 0) {
        throw new Error("Empty response from Gemini");
      }

      return text;
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      throw new Error(`Gemini API error: ${error?.message || "Unknown error"}`);
    }
  }
}

