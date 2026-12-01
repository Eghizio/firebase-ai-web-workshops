import { app } from "../../firebase.app.config";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { AuthProviderFactory } from "./providers";

/* Mozna dodać status ładowania wykorzystując: await auth.authStateReady(); ORAZ if (auth.currentUser); */
const auth = getAuth(app);

const EmailPasswordAuthProvider = AuthProviderFactory.forEmailPassword();

document.getElementById("btn-login-google").classList.remove("hidden");
document.getElementById("btn-login-anon").classList.remove("hidden");

document
  .getElementById("btn-login-google")
  .addEventListener("click", async () => {
    await AuthProviderFactory.forGoogle()
      .login()
      .catch((err) => (authError.textContent = err.message));
  });

document
  .getElementById("btn-login-anon")
  .addEventListener("click", async () => {
    await AuthProviderFactory.forAnonymous()
      .login()
      .catch((err) => (authError.textContent = err.message));
  });

/* Email & Password */
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const authError = document.getElementById("auth-error");

async function zarejestruj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    await EmailPasswordAuthProvider.register(email, password);
  } catch (err) {
    authError.textContent = err.message;
  }
}

async function zaloguj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    await EmailPasswordAuthProvider.login(email, password);
  } catch (err) {
    authError.textContent = err.message;
  }
}

async function wyloguj() {
  await signOut(auth);
  authError.textContent = "";
}

document.getElementById("btn-register").addEventListener("click", zarejestruj);
document.getElementById("btn-login").addEventListener("click", zaloguj);
document.getElementById("btn-logout").addEventListener("click", wyloguj);

function zareagujNaZmianeZalogowania(user) {
  if (user) {
    document.getElementById("auth-box").classList.add("hidden");
    document.getElementById("app-box").classList.remove("hidden");
    console.log({ user });

    /* Wyświetl nazwę uzytkownika */
    const displayName = user.isAnonymous ? "Anonymous" : user.email;
    document.getElementById("user-email").textContent = displayName;

    /* Wyświetl zdjęcie uzytkownika */
    if (user?.photoURL) {
      const img = document.getElementById("avatar");
      img.src = user.photoURL;
      img.classList.remove("hidden");
    }

    /* Wypisz do konsoli sposób logowania */
    const provider = user.providerData.at(0)?.providerId ?? "anonymous";
    console.log({ provider }); // "password" | "google.com" | "anonymous"

    /* Wyświetl unikalne id uzytkownika */
    document.getElementById("user-id").textContent = user.uid;
  } else {
    document.getElementById("auth-box").classList.remove("hidden");
    document.getElementById("app-box").classList.add("hidden");
    document.getElementById("avatar").classList.add("hidden");
  }
}

// Reakcja na zmianę stanu zalogowania
onAuthStateChanged(auth, zareagujNaZmianeZalogowania);
