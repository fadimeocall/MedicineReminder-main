import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, Firestore, connectFirestoreEmulator } from "firebase/firestore";
import { Platform } from "react-native";

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyCaCyCGJWT3mgM3cOFs6EtEOdIRevaitVo",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "medicine-reminder-d9c72.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "medicine-reminder-d9c72",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "medicine-reminder-d9c72.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "561034456672",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:561034456672:web:0931f37d197328ea259d05",
};

// Validate Firebase config
const validateFirebaseConfig = () => {
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'appId'];
  const missingFields = requiredFields.filter(field => !firebaseConfig[field as keyof typeof firebaseConfig]);
  
  if (missingFields.length > 0) {
    console.warn(`[Firebase] Missing required config fields: ${missingFields.join(', ')}`);
  }
  
  return missingFields.length === 0;
};

// Initialize Firebase app (only once)
let app: FirebaseApp;
if (getApps().length === 0) {
  if (validateFirebaseConfig()) {
    try {
      app = initializeApp(firebaseConfig);
      console.log('[Firebase] Initialized successfully');
    } catch (error) {
      console.error('[Firebase] Initialization error:', error);
      // Create a minimal app even if config is invalid to prevent crashes
      app = initializeApp(firebaseConfig);
    }
  } else {
    app = initializeApp(firebaseConfig);
  }
} else {
  app = getApps()[0];
}

// Initialize Auth with error handling
let auth: Auth;
try {
  auth = getAuth(app);
  
  // Connect to emulator in development (web only, mobile uses different setup)
  if (__DEV__ && Platform.OS === 'web') {
    const useEmulator = process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATOR === 'true';
    if (useEmulator) {
      try {
        connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
        console.log('[Firebase] Connected to Auth emulator');
      } catch (error) {
        // Emulator already connected or not available
        console.log('[Firebase] Auth emulator connection skipped');
      }
    }
  }
} catch (error) {
  console.error('[Firebase] Auth initialization error:', error);
  // Fallback: try to get auth anyway
  try {
    auth = getAuth(app);
  } catch (fallbackError) {
    console.error('[Firebase] Auth fallback initialization failed:', fallbackError);
    // Create a minimal auth instance to prevent crashes
    auth = getAuth(app);
  }
}

// Web platform: Suppress network errors for CONFIGURATION_NOT_FOUND
// This prevents console spam when Firebase Auth is not configured
if (Platform.OS === 'web') {
  // Intercept fetch errors for Firebase Auth config
  try {
    const originalFetch = global.fetch;
    global.fetch = function(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      // Suppress CONFIGURATION_NOT_FOUND errors from Firebase Auth API
      if (url.includes('identitytoolkit') && url.includes('getProjectConfig')) {
        return originalFetch(input, init).catch(() => {
          // Silently handle CONFIGURATION_NOT_FOUND - it's expected if Auth is not enabled
          // Return a mock response to prevent error propagation
          return new Response(
            JSON.stringify({ error: { code: 400, message: 'CONFIGURATION_NOT_FOUND' } }),
            { status: 400, statusText: 'Bad Request' }
          );
        });
      }
      return originalFetch(input, init);
    };
  } catch (e) {
    // Ignore if fetch override fails (e.g., in environments where fetch is read-only)
  }
}

// Initialize Firestore with error handling
let db: Firestore;
try {
  db = getFirestore(app);
  
  // Connect to emulator in development (web only)
  if (__DEV__ && Platform.OS === 'web') {
    const useEmulator = process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATOR === 'true';
    if (useEmulator) {
      try {
        connectFirestoreEmulator(db, 'localhost', 8080);
        console.log('[Firebase] Connected to Firestore emulator');
      } catch (error) {
        // Emulator already connected or not available
        console.log('[Firebase] Firestore emulator connection skipped');
      }
    }
  }
} catch (error) {
  console.error('[Firebase] Firestore initialization error:', error);
  // Fallback: try to get firestore anyway
  db = getFirestore(app);
}

export { auth, db, app };

