import { signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebaseConfig";

export const register = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
}

export const login = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
}

export const logout = () => {
  return signOut(auth);
}