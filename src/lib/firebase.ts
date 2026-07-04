import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBxLE7XIVRWs9oZGzUh7SevPoHnQHIZNQ4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "daring-modem-n8gvj.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "daring-modem-n8gvj",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "daring-modem-n8gvj.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1076035954309",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1076035954309:web:efa7f26d65188de190abec"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app, "ai-studio-kiddoobabystore-4b3b4d93-6369-49ab-b9f4-4c9d07e5b919");
