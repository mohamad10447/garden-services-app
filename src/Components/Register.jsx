import { Mail, Lock, User, LockKeyhole } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "../CSS/Register.css"
import { useState } from "react";
import { RegisterUser } from "../ApiServices/RegisterUser";
import { signInWithGoogle } from "../ApiServices/GoogleAuth";
// import { auth, db } from "../Database/firebase";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { collection, addDoc } from "firebase/firestore";

const Register = () => {

    const location = useLocation()

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmpass, setConfirmPass] = useState("");
    const [status, setStatus] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        const emailValidation = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const nameValidation = /^[A-Za-z\s]{2,}$/

        if (name.trim().length == 0 || email.trim().length == 0 || password.trim().length == 0 ||
            confirmpass.trim().length == 0) {
            setStatus("All fields are required !");
        }

        else if (!nameValidation.test(name)) {
            setStatus("Invalid credentials!");
        }

        else if (!emailValidation.test(email)) {
            setStatus
                ("Invalid credentials!")
        }

        else if (password.toLowerCase() != confirmpass.toLowerCase()) {
            setStatus("Match the confirm password and the password!");
        }

        else {

            const isRegistered = await RegisterUser(name, email, password);

            if (isRegistered.success) {
                setStatus("Registration successful!");
                navigate("/Login")
                
            } else {
                setStatus(isRegistered.message);
            }


        }
    }
    const handleGoogleSignIn = async (e) => {
        e.preventDefault();
        const result = await signInWithGoogle();
        if (result.success) {
            setStatus("Google Sign-In successful!");
            navigate("/Home"); // Redirect after successful login
        } else {
            setStatus(result.message);
        }
    };

    return (
        <form className="form">


            <div className="flex-column">

                <label htmlFor="name">Name</label>

            </div>
            <div className="inputForm">

                <label htmlFor="name"><User size={20} /></label>

                <input placeholder="Enter your Name" id="name" className="input"
                    type="text" onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="flex-column">

                <label htmlFor="email">Email</label>

            </div>
            <div className="inputForm">

                <label htmlFor="email"><Mail size={20} /></label>

                <input placeholder="Enter your Email" id="email" className="input"
                    type="text" onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="flex-column">

                <label htmlFor="pass">Password</label>

            </div>

            <div className="inputForm">

                <label htmlFor="pass"><Lock size={20} /></label>

                <input placeholder="Enter your Password" className="input"
                    id="pass" type="password" onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="flex-column">

                <label htmlFor="confirmpass">Confirm Password</label>

            </div>

            <div className="inputForm">

                <label htmlFor="confirmpass"><Lock size={20} /></label>

                <input placeholder="Confirm your Password" className="input"
                    id="confirmpass" type="password" onChange={(e) => setConfirmPass(e.target.value)} />
            </div>

            <button className="button-submit" onClick={(e) => handleRegister(e)}>Register</button>

            <p>{status}</p>

            <p className="p line">Or With</p>

            <div className="flex-row">
                <button className="btn google" onClick={handleGoogleSignIn}>
                    <img src="../Images/Google.png" alt="" loading='lazy' />
                    <span>Google</span>
                </button>

            </div>
        </form>
    );
};

export default Register;
