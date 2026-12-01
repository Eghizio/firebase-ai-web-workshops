import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  // ✅ TODO 0: Wklej swój config z Firebase Console.
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_FIREBASE_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID",
};

const RECAPTCHA_SITE_KEY = "KLUCZ_WITRYNY_RECAPTCHA_V3";

// 1. Inicjalizacja aplikacji
export const app = initializeApp(firebaseConfig);

// 2. Tryb debugowania dla localhost (wygeneruje token w konsoli przeglądarki)
self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

// 3. Inicjalizacja App Check (wymagana m.in. dla AI Logic)
export const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY),
  isTokenAutoRefreshEnabled: true,
});

// 4. Dodatkowo aktywacja analityki aplikacji
const analytics = getAnalytics(app);
