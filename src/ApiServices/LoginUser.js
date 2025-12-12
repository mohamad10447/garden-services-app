import { auth, db } from "../Database/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";

export const LoginUser = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Query Firestore to get the user's role
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("email", "==", email));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            return { success: true, user: user, role: userData.role };
        } else {
            return { success: false, message: "User not found in database!" };
        }
    } catch (error) {
        console.error("Error logging in:", error.message);
        return { success: false, message: "Invalid email or password!" };
    }
};
