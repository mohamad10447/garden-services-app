import { auth, db } from "../Database/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

export const RegisterUser = async (name, email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const userId = userCredential.user.uid; // Get the user ID

        // Add user to Firestore with default role as "client"
        await addDoc(collection(db, "users"), { 
            uid: userId,
            name, 
            email, 
            role: "client" 
        });

        return { success: true };
    } catch (error) {
        console.error("Error registering:", error.message);
        return { success: false, message: "Registration Failed!" };
    }
};
