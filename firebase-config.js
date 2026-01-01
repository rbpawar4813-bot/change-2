import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDl7X_jO0Sbk7pecqCn8GaNVYQ8uL5oEBs",
  authDomain: "axionyx-1dad6.firebaseapp.com",
  projectId: "axionyx-1dad6",
  storageBucket: "axionyx-1dad6.firebasestorage.app",
  messagingSenderId: "224089871742",
  appId: "1:224089871742:web:2db3257c1b6908e6f6cf2f",
  measurementId: "G-0217SQTH92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };
