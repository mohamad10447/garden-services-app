import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Database/firebase";
import "../../CSS/AdminMessages.css";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      const messagesCollection = collection(db, "messages");
      const messagesSnapshot = await getDocs(messagesCollection);
      const messagesList = messagesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(messagesList);
    };

    fetchMessages();
  }, []);

  const handleReply = (email) => {
    window.location.href = `mailto:${email}?subject=Response to Your Inquiry&body=Hello,`;
  };

  return (
    <div className="admin-messages-container">
      <h2>User Messages</h2>
      <div className="messages-grid">
        {messages.map((msg) => (
          <div key={msg.id} className="message-card">
            <div className="message-header">
              <h3>{msg.name}</h3>
              <p>{msg.email}</p>
            </div>
            <div className="message-body">
              <p>{msg.message}</p>
            </div>
            <div className="message-actions">
              <button onClick={() => handleReply(msg.email)}>Reply</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMessages;