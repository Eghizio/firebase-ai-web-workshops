import "../../style.css";
import { app } from "../../firebase.app.config";

/* W przypadku problemem z NPM mozna wykorzystac paczki z CDN np:
import { getAI } from "https://gstatic.com";
*/

import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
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

const MODEL_NAME = "gemini-3.5-flash-lite";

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

const MILESTONE = 20;
// const MILESTONE = 42;
milestoneEl.textContent = MILESTONE;

// =========================================================
// 🎯 CHECKPOINT 1 (00:10 - 00:30): LOGOWANIE
// =========================================================
function onUser(user) {
  playerName = user.displayName || "Gracz_" + user.uid.slice(0, 5);
  playerInfo.textContent = `Zalogowano jako: ${playerName}`;
  loginBtn.style.display = "none";
  clickBtn.disabled = false;
}
// onAuthStateChanged(auth, (user) => {
//   if (user) onUser(user);
// });
loginBtn.addEventListener("click", async () => {
  const result = await signInWithPopup(auth, new GoogleAuthProvider());
  const user = result.user;

  onUser(user);
});

// =========================================================
// 🎯 CHECKPOINT 2 (00:30 - 00:50): KLIKANIE + AI ROAST
// =========================================================
clickBtn.addEventListener("click", async () => {
  score++;
  scoreEl.textContent = score;

  if (score % MILESTONE === 0) {
    await generateAIRoast(score);
  }
});

async function generateAIRoast(currentScore) {
  aiCommentEl.textContent = "🤖 AI wymyśla komentarz...";

  const model = getGenerativeModel(ai, {
    model: MODEL_NAME,
    systemInstruction:
      "Jesteś zabawnym, przyjaznym komentatorem e-sportowym na szkolnych warsztatach. Twoje żarty są w 100% cenzuralne i odpowiednie dla uczniów. Odpowiadaj jednym krótkim zdaniem po polsku. Możesz wplatać slang Gen Z",
  });

  const prompt = `Gracz ${playerName} kliknął przycisk już ${currentScore} razy. Skomentuj jego zapał lub wymyśl mu śmieszny tytuł!`;
  const result = await model.generateContent(prompt);
  const reply = result.response.text();

  aiCommentEl.textContent = reply;

  await addDoc(collection(db, "roasts"), {
    player: playerName,
    score: currentScore,
    text: reply,
    createdAt: serverTimestamp(),
  });
}

// =========================================================
// 🎯 CHECKPOINT 3 (00:50 - 01:10): TABLICA KLASY NA ŻYWO
// =========================================================
const q = query(
  collection(db, "roasts"),
  orderBy("createdAt", "desc"),
  limit(10),
);

onSnapshot(q, (snapshot) => {
  feedListEl.innerHTML = "";
  snapshot.forEach((doc) => {
    const data = doc.data();

    const li = document.createElement("li");
    li.textContent = `[${data.player} • ${data.score} kliknięć]: ${data.text}`;
    feedListEl.appendChild(li);
  });
});
