import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCEQH9lW04ADXjCdHMqDuEgSvuOd_-by_4",
  authDomain: "dompet-mahasiswa-ec5b3.firebaseapp.com",
  projectId: "dompet-mahasiswa-ec5b3",
  storageBucket: "dompet-mahasiswa-ec5b3.firebasestorage.app",
  messagingSenderId: "392671502520",
  appId: "1:392671502520:web:74a66d1aeb6eeb31d5544d",
  measurementId: "G-MBV2XC40BX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
