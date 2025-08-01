// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

// TODO: Add your own Firebase configuration from your Firebase project settings
const firebaseConfig = {
  apiKey: "AIzaSyBXUHqaB0kGfcl9zQlI5wP6PB8CHgMDrM4",
  authDomain: "strong-8961c.firebaseapp.com",
  projectId: "strong-8961c",
  storageBucket: "strong-8961c.firebasestorage.app",
  messagingSenderId: "1096150549110",
  appId: "1:1096150549110:web:622ad22f0f08ecca149557",
  measurementId: "G-BRMTSLYPQ7"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
const analytics = getAnalytics(app);
