// =========================================================
// 🎯 CHECKPOINT 1 (00:10 - 00:30): LOGOWANIE
// =========================================================
loginBtn.addEventListener("click", async () => {
  const result = await signInWithPopup(auth, new GoogleAuthProvider());
  const user = result.user;

  playerName = user.displayName || "Gracz_" + user.uid.slice(0, 5);
  playerInfo.textContent = `Zalogowano jako: ${playerName}`;
  loginBtn.style.display = "none";
  clickBtn.disabled = false;
});
