import React, { useState } from "react";

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    
    // Organized by question categories
    const questionCategories = {
        "Products": [
            "What products do you sell?",
            "What is your best-selling product?",
            "Do you have seasonal plants?"
        ],
        "Purchasing": [
            "How do I place an order?",
            "What payment methods do you accept?",
            "Do you offer discounts?"
        ],
        "Support": [
            "What are your delivery options?",
            "How can I contact customer service?",
            "What is your return policy?"
        ]
    };
    
    const answers = {
        "What products do you sell?": "We offer a wide variety of gardening products including indoor/outdoor plants, clay pots, gardening tools, fertilizers, and seeds.",
        "What is your best-selling product?": "Our best-selling product is the Rose Plants collection, known for their vibrant colors and durability. Many customers also love our ceramic clay pots.",
        "Do you have seasonal plants?": "Yes! We rotate our stock seasonally. Currently we have spring flowering plants available.",
        "How do I place an order?": "Simply browse our products, add items to your cart, and proceed to checkout. We'll guide you through each step.",
        "What payment methods do you accept?": "We accept cash on delivery or payment via Whish account or OMT using the number 78847185. The recipient is Mohamad Tarhini.",
        "Do you offer discounts?": "Nowadays, no. In earlier times, we used to offer discounts on our products.",
        "What are your delivery options?": "Local delivery is also available for $3.",
        "How can I contact customer service?": "You can reach us at support@gardenshop.com or call +961 78847185 during business hours (9AM-5PM, Mon-Fri).",
        "What is your return policy?": "We accept returns within 14 days for unused products. Plants must be returned in their original condition."
    };
    
    return (
        <div style={{
            position: "fixed",
            bottom: "15px",
            right: "20px",
            width: "320px",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "0px 0px 15px rgba(0, 0, 0, 0.2)",
            padding: "15px",
            zIndex: 1000,
            transition: "all 0.3s ease",
        
        }}>
            {isOpen ? (
                <div>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "15px"
                    }}>
                        <h3 style={{ margin: 0, color: "#2e7d32", fontSize:"clamp(1rem, calc(1vw + 1rem), 1.5rem)" }}>Garden Shop Assistant</h3>
                        <button 
                            onClick={() => {
                                setIsOpen(false);
                                setSelectedQuestion(null);
                            }}
                            style={{
                                background: "none",
                                border: "none",
                                fontSize: "1.2rem",
                                cursor: "pointer",
                                color: "#666"
                            }}
                        >
                            ×
                        </button>
                    </div>
                    
                    {selectedQuestion ? (
                        <div style={{ marginBottom: "15px" }}>
                            <p style={{ 
                                fontWeight: "bold",
                                color: "#2e7d32",
                                marginBottom: "10px"
                            }}>Q: {selectedQuestion}</p>
                            <p style={{ 
                                backgroundColor: "#f5f5f5",
                                padding: "10px",
                                borderRadius: "5px"
                            }}>{answers[selectedQuestion]}</p>
                            <button 
                                onClick={() => setSelectedQuestion(null)}
                                style={{
                                    width: "100%",
                                    marginTop: "10px",
                                    padding: "8px",
                                    backgroundColor: "#f5f5f5",
                                    color: "#333",
                                    border: "none",
                                    borderRadius: "5px",
                                    cursor: "pointer"
                                }}
                            >
                                Back to questions
                            </button>
                        </div>
                    ) : (
                        <>
                            <p style={{ 
                                marginBottom: "15px",
                                color: "#666"
                            }}>How can I help you today? Choose a question:</p>
                            
                            {Object.entries(questionCategories).map(([category, questions]) => (
                                <div key={category} style={{ marginBottom: "15px" }}>
                                    <h4 style={{ 
                                        margin: "0 0 10px 0",
                                        color: "#2e7d32",
                                        fontSize: "1rem"
                                    }}>{category}</h4>
                                    <ul style={{ 
                                        listStyle: "none",
                                        padding: 0,
                                        margin: 0
                                    }}>
                                        {questions.map((question, index) => (
                                            <li 
                                                key={index}
                                                onClick={() => setSelectedQuestion(question)}
                                                style={{
                                                    padding: "8px 10px",
                                                    marginBottom: "5px",
                                                    backgroundColor: "#f5f5f5",
                                                    borderRadius: "5px",
                                                    cursor: "pointer",
                                                    transition: "background-color 0.2s",
                                                    ":hover": {
                                                        backgroundColor: "#e0e0e0"
                                                    }
                                                }}
                                            >
                                                {question}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </>
                    )}
                </div>
            ) : (
                <button 
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        backgroundColor: "#2e7d32",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "1rem",
                        fontWeight: "bold",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px"
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 12H16M12 8V16M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Need Help?
                </button>
            )}
        </div>
    );
};

export default Chatbot;