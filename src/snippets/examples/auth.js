import { app } from "../../firebase.app.config";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const auth = getAuth(app);

// Rejestracja nowego ucznia
async function zarejestruj(email, haslo) {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    haslo,
  );
  console.log("Utworzono konto:", userCredential.user.uid);
}

// Logowanie
async function zaloguj(email, haslo) {
  const userCredential = await signInWithEmailAndPassword(auth, email, haslo);
  console.log("Zalogowano:", userCredential.user.email);
}

// Wylogowanie
async function wyloguj() {
  await signOut(auth);
  console.log("Wylogowano");
}

// Nasłuchiwanie stanu logowania (reaguje automatycznie po odświeżeniu strony)
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Aktualny użytkownik:", user.email);
  } else {
    console.log("Nikt nie jest zalogowany");
  }
});
