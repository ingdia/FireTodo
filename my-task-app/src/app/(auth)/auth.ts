import { auth } from "../lib/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";


export const regiter = () => {
   createUserWithEmailAndPassword(auth,"email", "password");
    console.log("User registered");

}