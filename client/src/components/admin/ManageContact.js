import React, { useEffect, useState } from "react";

import { getMessages, deleteMessage } from "../../services/api";

function ManageContact() {
  /* STATES */

  const [messages, setMessages] = useState([]);

  /* FETCH */

  const fetchMessages = async () => {
    try {
      const res = await getMessages();

      setMessages(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  /* DELETE */

  const handleDelete = async (id) => {
    try {
      await deleteMessage(id);

      fetchMessages();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-contact-section">
      {/* HEADER */}

      <div className="manage-contact-header">
        <p className="manage-contact-subtitle">ADMIN PANEL</p>

        <h2 className="manage-contact-title">Contact Messages</h2>
      </div>

      {/* MESSAGES */}

      <div className="manage-contact-container">
        {messages.map((msg) => (
          <div className="manage-contact-card" key={msg._id}>
            <h3>{msg.name}</h3>

            <h4>{msg.email}</h4>

            <p className="contact-subject">{msg.subject}</p>

            <p>{msg.message}</p>

            <button
              className="delete-contact-btn"
              onClick={() => handleDelete(msg._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ManageContact;
