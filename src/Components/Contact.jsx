import { useState } from "react";
import "../CSS/Contact.css";
import { db } from "../Database/firebase"; 
import { collection, addDoc } from "firebase/firestore";
import axios from "axios";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        var nameValidation = /^[A-Za-z\s]{3,}$/;
        var emailValidation = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
        if (!name.trim() || !email.trim() || !message.trim()) {
            setStatus("All fields are required");
            return;
        }
    
        if (!nameValidation.test(name)) {
            setStatus("Invalid name; it should contain at least 3 characters");
            return;
        }
    
        if (!emailValidation.test(email)) {
            setStatus("Invalid email");
            return;
        }
    
        try {
            await addDoc(collection(db, "messages"), {
                name,
                email,
                message,
                createdAt: new Date()
            });
    
            setStatus("Message sent successfully");
            setName("");
            setEmail("");
            setMessage("");
        } catch (error) {
            console.error("Error sending message:", error);
            setStatus("Failed to send message");
        }
    };

    return (
        <div className="contact-container">
            <div className="contact-content">
                
                <div className="contact-form">
                    <h2>Contact Us</h2>
                    <form>
                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <textarea
                            rows="4"
                            placeholder="Your Message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        ></textarea>
                        <p style={{ color: status == "Message sent successfully" ? "green" : "red" }}>
                            {status}
                        </p>
                        <button type="submit" onClick={(e) => handleSubmit(e)}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}