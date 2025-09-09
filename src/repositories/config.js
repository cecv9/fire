// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8HMTL2EOOpfRKl1BrNNI-hd-Re0Uipz4",
  authDomain: "miproyecto-cfc2c.firebaseapp.com",
  projectId: "miproyecto-cfc2c",
  storageBucket: "miproyecto-cfc2c.firebasestorage.app",
  messagingSenderId: "804958078674",
  appId: "1:804958078674:web:59d68994a940390f8b8f0b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
