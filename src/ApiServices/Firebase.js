// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8od9_Ce26fPPEO8xY7fjD07m58_KS1fc",
  authDomain: "react-project-4efa0.firebaseapp.com",
  projectId: "react-project-4efa0",
  storageBucket: "react-project-4efa0.firebasestorage.app",
  messagingSenderId: "1094253160141",
  appId: "1:1094253160141:web:0814b74e2e63654f892b84",
  measurementId: "G-J31DH0KSQF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);