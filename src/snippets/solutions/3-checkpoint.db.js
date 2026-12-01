// =========================================================
// 🎯 CHECKPOINT 3 (00:50 - 01:10): TABLICA KLASY NA ŻYWO
// =========================================================

await addDoc(collection(db, "roasts"), {
  player: playerName,
  score: currentScore,
  text: reply,
  createdAt: serverTimestamp(),
});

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
