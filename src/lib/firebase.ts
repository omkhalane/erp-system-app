// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1DO5jaINvuLq2Vl_tnA8WbBEZCc-1Rr0",
  authDomain: "erpio-72cfm.firebaseapp.com",
  projectId: "erpio-72cfm",
  storageBucket: "erpio-72cfm.firebasestorage.app",
  messagingSenderId: "274707960053",
  appId: "1:274707960053:web:da61c1e0bd38d268ff35bc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
