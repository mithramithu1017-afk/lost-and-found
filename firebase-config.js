// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
   apiKey: "AIzaSyDCOlT4FNASNfapmJyZJ_uhEL-Vx7TnqTk",
  authDomain: "lost-found-123-43f0e.firebaseapp.com",
  projectId: "lost-found-123-43f0e",
  storageBucket: "lost-found-123-43f0e.firebasestorage.app",
  messagingSenderId: "1076032950022",
  appId: "1:1076032950022:web:6539f4e416fdaf1b831887"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
