import React, { useState } from "react";
import "../styles/styles.css";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch("http://localhost:4000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        alert("Message sent!");

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: ""
        });
    };

    return (
    <section class="contact-form">
      <h2>Contact Us</h2>
      <form id="contact-form" onSubmit={handleSubmit}>
        <div class="form-group">
          <label for="name">Name:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
        </div>
        <div class="form-group">
          <label for="phone">Phone:</label>
          <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
        </div>
        <div class="form-group">
          <label for="message">Message:</label>
          <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
        </div>
        <button type="submit" class="btn">Send Message</button>
      </form>
    </section>
    );
}

export default Contact;