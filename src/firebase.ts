// firebase.ts
import { initializeApp } from "firebase/app";

// 👇 Uncomment these as per your usage
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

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

// 👇 Export only what you need
// const auth = getAuth(app);
// const db = getFirestore(app);
// const storage = getStorage(app);

// export { app, auth, db, storage };
export { app };
