import React, { useState } from "react";
import { ResetPassword } from "../ApiServices/ResetPassword";
import { Mail } from "lucide-react";
// import "../CSS/ForgotPassword.css";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");

    const handleReset = async (e) => {
        e.preventDefault();
        if (!email.trim()) {
            setStatus("Email is required!");
            return;
        }
        const response = await ResetPassword(email);
        setStatus(response.message);
    };

    return (
        <form className="form">
            <h2>Reset Password</h2>
            <div className="flex-column">
                <label htmlFor="email">Email</label>
            </div>
            <div className="inputForm">
                <label htmlFor="email"><Mail size={20} /></label>
                <input placeholder="Enter your Email" id="email" className="input"
                    type="text" onChange={(e) => setEmail(e.target.value)} />
            </div>
            <button className="button-submit" onClick={handleReset}>Reset Password</button>
            <p>{status}</p>
        </form>
    );
};

export default ForgotPassword;
