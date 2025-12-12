import { auth, googleProvider, db } from "../Database/firebase";
import { signInWithPopup } from "firebase/auth";
import { collection, query, where, getDocs, addDoc, doc, setDoc } from "firebase/firestore";

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const usersRef = collection(db, "users");
    const userQuery = query(usersRef, where("email", "==", user.email));
    const querySnapshot = await getDocs(userQuery);

    let role = "client"; // Default role

    if (querySnapshot.empty) {
      // New user: Save to Firestore with default role "client"
      await addDoc(usersRef, {
        name: user.displayName,
        email: user.email,
        role: "client",
      });
    } else {
      // Existing user: Retrieve their role
      querySnapshot.forEach((doc) => {
        role = doc.data().role || "client"; // Ensure there's a fallback
      });
    }

    return { success: true, user, role };
  } catch (error) {
    console.error("Google Sign-In Error:", error.message);
    return { success: false, message: "Google Sign-In Failed!" };
  }
};
