import { app } from "../../../firebase.app.config";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const GoogleProvider = {
  async register() {
    alert("No need to register Google users - just log in using Google 😃");
  },

  async login() {
    await signInWithPopup(auth, provider);
  },

  async logout() {
    await signOut(auth);
  },
};
