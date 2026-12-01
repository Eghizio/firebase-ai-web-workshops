import { app } from "../../../firebase.app.config";
import { getAuth, signOut, signInAnonymously } from "firebase/auth";

const auth = getAuth(app);

export const AnonymousProvider = {
  async register() {
    alert("No need to register Anonymous users - just log in Anonymously 😃");
  },

  async login() {
    await signInAnonymously(auth);
  },

  async logout() {
    await signOut(auth);
  },
};
