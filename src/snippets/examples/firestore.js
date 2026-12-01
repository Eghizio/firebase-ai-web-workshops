import { app } from "../../firebase.app.config";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

const db = getFirestore(app);
const wiadomosciRef = collection(db, "wiadomosci");

// Zapis nowego dokumentu do kolekcji
async function wyslijWiadomosc(autor, tresc) {
  const docRef = await addDoc(wiadomosciRef, {
    autor: autor,
    tresc: tresc,
    utworzono: serverTimestamp(),
  });
  console.log("Zapisano dokument o ID:", docRef.id);
}

// Jednorazowy odczyt wszystkich dokumentów
async function pobierzWiadomosci() {
  const snapshot = await getDocs(wiadomosciRef);
  snapshot.forEach((doc) => {
    console.log(doc.id, "=>", doc.data());
  });
}

// Nasłuchiwanie zmian na żywo (Real-time)
onSnapshot(wiadomosciRef, (snapshot) => {
  console.log("--- Aktualizacja listy wiadomości ---");
  snapshot.forEach((doc) => {
    console.log(`${doc.data().autor}: ${doc.data().tresc}`);
  });
});
