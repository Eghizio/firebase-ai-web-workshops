import { app } from "../../firebase.app.config";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

const db = getFirestore(app);
const auth = getAuth(app);

const COLLECTION_PATH = "messages";
const messagesRef = collection(db, COLLECTION_PATH);

/* TWORZENIE OBIEKTU WIADOMOŚCI */
export const msg = (text, role = "USER") => ({
  text,
  author: {
    uid: auth.currentUser.uid,
    name: role === "AI" ? "Gemini AI" : auth.currentUser.email,
    isAi: role === "AI",
  },
  createdAt: serverTimestamp(),
});

const withId = (doc) => ({ id: doc.id, ...doc.data() });

export const Message = {
  /* ZAPIS: Wysłanie wiadomości */
  async send(message) {
    await addDoc(messagesRef, {
      ...message,
      createdAt: serverTimestamp(),
    });
  },

  /* USUWANIE: Usuwa dokument na podstawie jego identyfikatora */
  async delete(messageId) {
    const docRef = doc(db, COLLECTION_PATH, messageId);
    await deleteDoc(docRef);
  },

  /* EDYCJA: Modyfikuje tylko wskazane pola, pozostałe są nietknięte */
  async edit(messageId, newText) {
    const docRef = doc(db, COLLECTION_PATH, messageId);

    await updateDoc(docRef, {
      text: newText,
      edited: true,
    });
  },

  /* ODCZYT JEDNORAZOWY: Pojedynczy dokument na podstawie jego identyfikatora */
  async getOneById(messageId) {
    const docRef = doc(db, COLLECTION_PATH, messageId);
    const snap = await getDoc(docRef);

    return snap.exists() ? withId(snap) : null;
  },

  /* ODCZYT JEDNORAZOWY: Na podstawie autora (filtrowanie), oraz chronologicznie (sortowanie), z limitem */
  async getManyByUser(userId, count = 20) {
    /* Wymaga: Composite Index */
    const q = query(
      messagesRef,
      where("uid", "==", userId), // update uid to userId
      orderBy("createdAt", "desc"),
      limit(count),
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(withId);
  },

  /* ODCZYT NA ZYWO: Nasłuchuje na nowe wiadomości */
  subscribe(onMessagesCallback) {
    const q = query(messagesRef, orderBy("createdAt", "asc"), limit(50));

    /* Zwracana jest funkcja która anuluje nasłuchiwanie */
    const unsubscribeFunction = onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map(withId);

      onMessagesCallback(messages);
    });

    return unsubscribeFunction;
  },
};
