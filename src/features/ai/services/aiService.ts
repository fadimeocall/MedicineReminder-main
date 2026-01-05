import { getApiUrl, API_CONFIG } from "@/src/shared/constants/api";

/**
 * AI Service
 * Backend'e mesaj gönderir, text response alır
 */
interface AIResponse {
  answer: string;
  error?: string;
}

/**
 * Kullanıcı mesajını backend'e gönderir ve AI'dan text cevabı alır
 * @param question - Kullanıcının sorusu
 * @returns AI'dan gelen text cevabı
 */
export async function askAI(question: string): Promise<string> {
  if (!question || typeof question !== "string" || question.trim().length === 0) {
    throw new Error("Question is required");
  }

  const apiUrl = getApiUrl(API_CONFIG.ENDPOINTS.ASK_MEDICINE_AI);
  
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question: question.trim() }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data: AIResponse = await response.json();
    
    if (data.error) {
      throw new Error(data.error);
    }
    
    if (!data.answer || typeof data.answer !== "string") {
      throw new Error("Invalid response format");
    }
    
    return data.answer;
  } catch (error: any) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error: Could not connect to AI service");
    }
    throw error;
  }
}

