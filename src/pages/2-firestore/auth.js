import { app } from "../../firebase.app.config";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { AuthProviderFactory } from "../0-auth/providers";

const auth = getAuth(app);

/* Logowanie Google */
document
  .getElementById("btn-login-google")
  .addEventListener("click", async () => {
    await AuthProviderFactory.forGoogle()
      .login()
      .catch(
        (err) =>
          (document.getElementById("auth-error").textContent = err.message),
      );
  });

/* Wylogowanie */
document.getElementById("btn-logout").addEventListener("click", async () => {
  await signOut(auth);
  authError.textContent = "";
});

function authChangeCallback(user) {
  if (user) {
    document.getElementById("auth-box").classList.add("hidden");
    document.getElementById("app-box").classList.remove("hidden");
    console.log({ user });

    /* Wyświetl nazwę uzytkownika */
    const displayName = user.isAnonymous ? "Anonymous" : user.email;
    document.getElementById("user-email").textContent = displayName;
    /* Wyświetl unikalne id uzytkownika */
    document.getElementById("user-id").textContent = user.uid;

    /* Wyświetl zdjęcie uzytkownika */
    if (user?.photoURL) {
      const img = document.getElementById("avatar");
      img.src = user.photoURL;
      img.classList.remove("hidden");
    }
  } else {
    document.getElementById("auth-box").classList.remove("hidden");
    document.getElementById("app-box").classList.add("hidden");
    document.getElementById("avatar").classList.add("hidden");
  }
}

// Reakcja na zmianę stanu zalogowania
onAuthStateChanged(auth, authChangeCallback);
