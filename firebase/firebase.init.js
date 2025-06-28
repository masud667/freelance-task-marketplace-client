// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhJ7mE7dG-8CKDbjrmdsOYu1MP2f7Ej5U",
  authDomain: "freelance-task-marketpla-f462b.firebaseapp.com",
  projectId: "freelance-task-marketpla-f462b",
  storageBucket: "freelance-task-marketpla-f462b.firebasestorage.app",
  messagingSenderId: "956374694013",
  appId: "1:956374694013:web:bfcdf9bce514038c015914"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
export const auth = getAuth(app)