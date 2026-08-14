

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzT0LOifS49rfQaBmlFuleqknBTV6-YYU",
  authDomain: "smart-deals-again-c3bbb.firebaseapp.com",
  projectId: "smart-deals-again-c3bbb",
  storageBucket: "smart-deals-again-c3bbb.firebasestorage.app",
  messagingSenderId: "1019499915127",
  appId: "1:1019499915127:web:a3bc07822a634103c42372"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

