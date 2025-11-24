import { FirebaseApp, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2BDZaPl3c0xlNwmfuesVDGw5RjlA4vvA",
  authDomain: "dictionaryapp-90616.firebaseapp.com",
  projectId: "dictionaryapp-90616",
  storageBucket: "dictionaryapp-90616.firebasestorage.app",
  messagingSenderId: "422497885890",
  appId: "1:422497885890:web:97524a7405e65c7381255b"
};

const app: FirebaseApp = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
