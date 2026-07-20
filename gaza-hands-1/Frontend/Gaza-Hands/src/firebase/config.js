// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEJg0m3sJeuHOPRKaJugNi4AN_tBSvUKk",
  authDomain: "gaza-hands.firebaseapp.com",
  projectId: "gaza-hands",
  storageBucket: "gaza-hands.firebasestorage.app",
  messagingSenderId: "199051156471",
  appId: "1:199051156471:web:149a1d001ccc39033aecf2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
