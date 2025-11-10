// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjJtdmd7in909Jdcxzg2P6ML9ZxDmy96I",
  authDomain: "authentication-5e4a3.firebaseapp.com",
  projectId: "authentication-5e4a3",
  storageBucket: "authentication-5e4a3.firebasestorage.app",
  messagingSenderId: "748289740076",
  appId: "1:748289740076:web:718b6601eab2dee2fc3089",
  measurementId: "G-2FWJ3RWNRB"
}; 

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db= getFirestore(app);