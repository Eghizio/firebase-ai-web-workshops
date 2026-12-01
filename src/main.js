import "./style.css";
import { app } from "./firebase.app.config";

/* W przypadku problemem z NPM mozna wykorzystac paczki z CDN np:
import { getAI } from "https://gstatic.com";
*/

import {
  getAuth,
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

const auth = getAuth(app);
const db = getFirestore(app);
const ai = getAI(app, { backend: new GoogleAIBackend() });

/* Wybór modelu: https://firebase.google.com/docs/ai-logic/models */
const MODEL_NAME = "gemini-3.5-flash-lite";
// const MODEL_NAME = "gemini-3.8-flash";
// const MODEL_NAME = "gemini-4-hydrogen";

// Elementy DOM
const loginBtn = document.getElementById("login-btn");
const playerInfo = document.getElementById("player-info");
const scoreEl = document.getElementById("score");
const clickBtn = document.getElementById("click-btn");
const aiCommentEl = document.getElementById("ai-comment");
const feedListEl = document.getElementById("feed-list");
const milestoneEl = document.getElementById("milestone");

let score = 0;
let playerName = "Anonim";
let milestone = 10;

// =========================================================
// 🎯 CHECKPOINT 1 (00:10 - 00:30): LOGOWANIE
// =========================================================
loginBtn.addEventListener("click", async () => {
  // ✅ TODO 1:
  // 1.1. Zaloguj gracza np. await signInWithPopup(auth, new GoogleAuthProvider()).
  // 1.2. Ustaw `playerName` np. "Gracz_" + user.uid.slice(0, 5) lub wyciągnij nazwę uzytkownika z obiektu `auth`.
  // 1.3. Zaktualizuj tekst w `playerInfo`, ukryj `loginBtn` i odblokuj `clickBtn` (disabled = false).
  // ⭐ BONUS 1.4: Dodaj przycisk Wyloguj.
  // ⭐ BONUS 1.5: Dodaj Avatar gracza.
  // ============ ⬇️ Miejsce na twój kod ⬇️ ============
});

// =========================================================
// 🎯 CHECKPOINT 2 (00:30 - 00:50): KLIKANIE + AI ROAST
// =========================================================
clickBtn.addEventListener("click", async () => {
  // ✅ TODO 2:
  // 2.1. Zwiększ wynik o jeden.
  // 2.2. Wyświetl wynik w `scoreEl.textContent`.
  // ⭐ BONUS 2.3:. Zmieniaj progresywnie cel `milestone` i zaktualizuj text `milestoneEl`.
  // ============ ⬇️ Miejsce na twój kod ⬇️ ============

  // Co 10 kliknięć wywołujemy AI
  if (score % milestone === 0) {
    await generateAIRoast(score);
  }
});

async function generateAIRoast(currentScore) {
  aiCommentEl.textContent = "🤖 AI wymyśla komentarz...";

  // ✅ TODO 3:
  // 3.1. Utwórz model Gemini np. 'gemini-3.5-flash-lite'
  // 3.2. Wygeneruj krótki, zabawny cenzuralny komentarz (1 zdanie po polsku) o tym, że gracz kliknął już `currentScore` razy.
  // 3.3. Wyświetl odpowiedź w `aiCommentEl.textContent`.
  // ⭐ BONUS 3.4: Wykorzystaj Streaming.
  // ============ ⬇️ Miejsce na twój kod ⬇️ ============

  // ✅ TODO 4 (Checkpoint 3):
  // 4.1. Zapisz komentarz do kolekcji "roasts" w Firestore (addDoc) z polami:
  //   { player: playerName, score: currentScore, text: reply, createdAt: serverTimestamp() }
  // ============ ⬇️ Miejsce na twój kod ⬇️ ============
}

// =========================================================
// 🎯 CHECKPOINT 3 (00:50 - 01:10): TABLICA KLASY NA ŻYWO
// =========================================================
// ✅ TODO 5:
// 5.1. Użyj `onSnapshot` na kolekcji "roasts" (posortowanej po `createdAt` desc, limit 10) i wyświetl wpisy w liście `feedListEl`.
// ============ ⬇️ Miejsce na twój kod ⬇️ ============

// =========================================================
// 🎯 CHECKPOINT 4 (01:10 - 01:20): Remix & Bonus
// =========================================================
// ✅ TODO 6:
// ⭐ BONUS 6.1: Dostosuj aplikację pod siebie 😉
