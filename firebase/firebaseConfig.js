import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDlUVnwLcdgMD7x2QEmiPzw-AuiFIa8V4w",
  authDomain: "bibliothequeapp-c837a.firebaseapp.com",
  projectId: "bibliothequeapp-c837a",
  storageBucket: "bibliothequeapp-c837a.appspot.com",
  messagingSenderId: "93531560312",
  appId: "1:93531560312:web:0695ef281a939f5e58108d",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
