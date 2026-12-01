import { app } from "../../../firebase.app.config";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

const auth = getAuth(app);

export const EmailPasswordProvider = {
  async register(email, password) {
    await createUserWithEmailAndPassword(auth, email, password);
  },

  async login(email, password) {
    await signInWithEmailAndPassword(auth, email, password);
  },

  async logout() {
    await signOut(auth);
  },
};
