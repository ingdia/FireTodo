import { signOut } from "firebase/auth/cordova";
import { auth } from "../lib/firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, } from "firebase/auth";


export const register = (email:string, password:string) => {
   createUserWithEmailAndPassword(auth,email, password);
    console.log("User registered");

}

export const login = (email:string, password:string) => {
  signInWithEmailAndPassword(auth,email, password);
  console.log("User logged in");
}

export const logout = () =>{
    signOut(auth);
}