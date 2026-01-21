
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";


// const firebaseConfig = {
//     apiKey: "AIzaSyB6G5Xk_tB3gAdl-TUwIuey8Ds49cBsbvo",
//     authDomain: "smart-todo-32a64.firebaseapp.com",
//     projectId: "smart-todo-32a64",
//     // storageBucket: "smart-todo-32a64.firebasestorage.app",
//     // messagingSenderId: "87782438559",
//     appId: "1:87782438559:web:6ed1bed0dde687656b54aa",
//     // measurementId: "G-0TS9JPRH8Z"
//   };
//   const app = initializeApp(firebaseConfig);
//   export const auth = getAuth(app)



// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB6G5Xk_tB3gAdl-TUwIuey8Ds49cBsbvo",
  authDomain: "smart-todo-32a64.firebaseapp.com",
  projectId: "smart-todo-32a64",
  appId: "1:87782438559:web:6ed1bed0dde687656b54aa",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Google Login Provider
export const googleProvider = new GoogleAuthProvider();
