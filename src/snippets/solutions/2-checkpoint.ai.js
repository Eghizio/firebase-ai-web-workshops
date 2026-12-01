// =========================================================
// 🎯 CHECKPOINT 2 (00:30 - 00:50): KLIKANIE + AI ROAST
// =========================================================
clickBtn.addEventListener("click", async () => {
  score++;
  scoreEl.textContent = score;

  if (score % 10 === 0) {
    await generateAIRoast(score);
  }
});

async function generateAIRoast(currentScore) {
  aiCommentEl.textContent = "🤖 AI wymyśla komentarz...";

  const model = getGenerativeModel(ai, {
    model: MODEL_NAME,
    systemInstruction:
      "Jesteś zabawnym, przyjaznym komentatorem e-sportowym na szkolnych warsztatach. Twoje żarty są w 100% cenzuralne i odpowiednie dla uczniów. Odpowiadaj jednym krótkim zdaniem po polsku.",
  });

  const prompt = `Gracz ${playerName} kliknął przycisk już ${currentScore} razy. Skomentuj jego zapał lub wymyśl mu śmieszny tytuł!`;
  const result = await model.generateContent(prompt);
  const reply = result.response.text();

  aiCommentEl.textContent = reply;

  // ✅ TODO 4 (Checkpoint 3):
  // Zapisz komentarz do kolekcji "roasts" w Firestore (addDoc)
}
