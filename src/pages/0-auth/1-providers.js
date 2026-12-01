import { app } from "../../firebase.app.config";
import {
  getAuth,
  // createUserWithEmailAndPassword,
  // signInWithEmailAndPassword,
  // signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { AuthProviderFactory } from "./providers";

const auth = getAuth(app);

const AuthProvider = AuthProviderFactory.forEmailPassword();
// const AuthProvider = AuthProviderFactory.forAnonymous();
// const AuthProvider = AuthProviderFactory.forGoogle();

/* Email & Password */
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const authError = document.getElementById("auth-error");

async function zarejestruj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    // await createUserWithEmailAndPassword(auth, email, password);
    await AuthProvider.register(email, password);
  } catch (err) {
    authError.textContent = err.message;
  }
}

async function zaloguj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    // await signInWithEmailAndPassword(auth, email, password);
    await AuthProvider.login(email, password);
  } catch (err) {
    authError.textContent = err.message;
  }
}

async function wyloguj() {
  // await signOut(auth);
  await AuthProvider.logout();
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
  } else {
    document.getElementById("auth-box").classList.remove("hidden");
    document.getElementById("app-box").classList.add("hidden");
    document.getElementById("avatar").classList.add("hidden");
  }
}

// Reakcja na zmianę stanu zalogowania
onAuthStateChanged(auth, zareagujNaZmianeZalogowania);
