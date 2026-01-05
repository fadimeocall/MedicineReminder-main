declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_URL?: string;
      GEMINI_API_KEY?: string;
    }
  }
}

export {};

