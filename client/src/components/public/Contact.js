import React, { useState } from "react";

import { sendMessage } from "../../services/api";

function Contact() {
  /* STATES */

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [subject, setSubject] = useState("");

  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState("");

  /* SUBMIT */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await sendMessage({
        name,
        email,
        subject,
        message,
      });

      setSuccess("Message envoyé avec succès ✅");

      /* RESET */

      setName("");

      setEmail("");

      setSubject("");

      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="contact-section" id="contact">
      {/* HEADER */}

      <div className="contact-header">
        <p className="contact-subtitle">GET IN TOUCH</p>

        <h2 className="contact-title">Contact Me</h2>
      </div>

      {/* FORM */}

      <form className="contact-form" onSubmit={handleSubmit}>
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

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Send Message</button>

        {success && <p className="contact-success">{success}</p>}
      </form>
    </section>
  );
}

export default Contact;
