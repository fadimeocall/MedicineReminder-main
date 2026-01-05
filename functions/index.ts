import * as admin from "firebase-admin";
import { askMedicineAI } from "./askMedicineAI";

// Initialize Firebase Admin (required for v7)
if (!admin.apps.length) {
  admin.initializeApp();
}

export { askMedicineAI };


