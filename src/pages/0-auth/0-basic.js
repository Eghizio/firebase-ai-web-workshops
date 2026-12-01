import { app } from "../../firebase.app.config";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const auth = getAuth(app);

/* Email & Password */
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const authError = document.getElementById("auth-error");

async function zarejestruj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    authError.textContent = err.message;
  }
}

async function zaloguj() {
  const email = emailInput.value;
  const password = passInput.value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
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
    document.getElementById("user-email").textContent = user.email;
  } else {
    document.getElementById("auth-box").classList.remove("hidden");
    document.getElementById("app-box").classList.add("hidden");
    document.getElementById("avatar").classList.add("hidden");
  }
}

// Reakcja na zmianę stanu zalogowania
onAuthStateChanged(auth, zareagujNaZmianeZalogowania);
