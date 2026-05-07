import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDFYffF-Guu8yNHoT-floHNBvTZDUyDfj4",
  authDomain: "picknplan-af232.firebaseapp.com",
  projectId: "picknplan-af232",
  storageBucket: "picknplan-af232.firebasestorage.app",
  messagingSenderId: "101051310837",
  appId: "1:101051310837:web:8fa9ede67e366bf06e5bbc",
  measurementId: "G-WEK1RL8MG7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();