import React, { useState } from "react";
import "../styles/styles.css";

function Signup() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:4000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await res.json();
        alert(data.message);

        if (res.ok) {
            setFormData({ name: "", email: "", password: "" });
        }
    };

    return (
        <section class="contact-form">
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>
                <div class="form-group">
                    <label for="name">Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} />
                </div>

                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>

                <div class="form-group">
                    <label for="password">Password:</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} />
                </div>

                <button type="submit" class="btn">Create Account</button>
            </form>
        </section>
    );
}

export default Signup;
