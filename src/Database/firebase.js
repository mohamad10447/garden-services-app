import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithPopup,
  linkWithCredential,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,getDoc,
  query,
  where,
  doc,
  updateDoc,
  serverTimestamp ,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8od9_Ce26fPPEO8xY7fjD07m58_KS1fc",
  authDomain: "react-project-4efa0.firebaseapp.com",
  projectId: "react-project-4efa0",
  storageBucket: "react-project-4efa0.appspot.com",
  messagingSenderId: "1094253160141",
  appId: "1:1094253160141:web:0814b74e2e63654f892b84",
  measurementId: "G-J31DH0KSQF",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
const githubProvider = new GithubAuthProvider();
githubProvider.addScope("user:email");

export const fetchProducts = async () => {
  try {
    const productsRef = collection(db, "products");
    const productsSnapshot = await getDocs(productsRef);
    const products = productsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log("Fetched Products:", products);
    return products;
  } catch (error) {
    console.error("Error fetching products:", error.message);
    return [];
  }
};

export {
  auth,
  db,
  googleProvider,
  facebookProvider,
  githubProvider,
  RecaptchaVerifier,
  getFirestore,
  collection,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
  getAuth,
  doc,
  getDoc,updateDoc
};
