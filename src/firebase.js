// src/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  setPersistence, 
  browserSessionPersistence 
} from "firebase/auth";

// ✅ Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDpSu6mjgE63jJZhYMukAHYAfHMraHeYn8",
  authDomain: "taskmaster-c09c9.firebaseapp.com",
  projectId: "taskmaster-c09c9",
  storageBucket: "taskmaster-c09c9.firebasestorage.app",
  messagingSenderId: "440204170487",
  appId: "1:440204170487:web:7b4bb003bc8cdaf6562ff2",
  measurementId: "G-Y2PKGZZ8LM"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// ✅ Set session persistence (clears when browser/tab is closed)
setPersistence(auth, browserSessionPersistence)
  .then(() => {
    console.log("Firebase Auth persistence set to SESSION only ✅");
  })
  .catch((error) => {
    console.error("Error setting persistence:", error);
  });
