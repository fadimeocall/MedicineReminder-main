/**
 * API Configuration
 * Development: Firebase Emulator kullanır
 * Production: Firebase Cloud Functions kullanır
 */
const FUNCTIONS_EMULATOR_HOST = process.env.EXPO_PUBLIC_FUNCTIONS_EMULATOR_HOST || "localhost";
const FUNCTIONS_EMULATOR_PORT = process.env.EXPO_PUBLIC_FUNCTIONS_EMULATOR_PORT || "5001";
const FIREBASE_FUNCTIONS_PROJECT_ID = process.env.EXPO_PUBLIC_FIREBASE_FUNCTIONS_PROJECT_ID || "medicine-reminder-80da4";
const FIREBASE_FUNCTIONS_REGION = process.env.EXPO_PUBLIC_FUNCTIONS_REGION || "us-central1";

const isDevelopment = __DEV__;
const isEmulator = isDevelopment;

export const API_CONFIG = {
  BASE_URL: isEmulator
    ? `http://${FUNCTIONS_EMULATOR_HOST}:${FUNCTIONS_EMULATOR_PORT}/${FIREBASE_FUNCTIONS_PROJECT_ID}/${FIREBASE_FUNCTIONS_REGION}`
    : `https://${FIREBASE_FUNCTIONS_REGION}-${FIREBASE_FUNCTIONS_PROJECT_ID}.cloudfunctions.net`,
  ENDPOINTS: {
    ASK_MEDICINE_AI: "/askMedicineAI",
  },
} as const;

export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

