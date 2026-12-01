import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

const firebaseConfig = {
  // TODO: Wklej swój config z Firebase Console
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
