import { auth } from "../Database/firebase";
import { sendPasswordResetEmail } from "firebase/auth";

export const ResetPassword = async (email) => {
    try {
        await sendPasswordResetEmail(auth, email);
        return { success: true, message: "Password reset email sent!" };
    } catch (error) {
        console.error("Error resetting password:", error.message);
        return { success: false, message: error.message };
    }
};
