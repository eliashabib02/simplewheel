const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",        // change if needed
    password: "",        // change if needed
    database: "cars"
});

// Connect to DB
db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL database");
});
// API endpoint (JSON)
app.get("/contacts", (req, res) => {
    const sql = "SELECT * FROM contact_us ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.send("Database error");
        }

        let html = `
            <h1>Contact Messages</h1>
            <table border="1" cellpadding="10">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Date</th>
                </tr>
        `;

        results.forEach(row => {
            html += `
                <tr>
                    <td>${row.id}</td>
                    <td>${row.name}</td>
                    <td>${row.email}</td>
                    <td>${row.phone}</td>
                    <td>${row.message}</td>
                    <td>${row.created_at}</td>
                </tr>
            `;
        });

        html += "</table>";
        res.send(html);
    });
});

// Contact form API
app.post("/contact", (req, res) => {
    const { name, email, phone, message } = req.body;

    const sql = `
        INSERT INTO contact_us (name, email, phone, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, message], (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({ success: false });
        } else {
            res.json({ success: true });
        }
    });
});

app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users (name, email, password)
            VALUES (?, ?, ?)
        `;

        db.query(sql, [name, email, hashedPassword], (err) => {
            if (err) {
                console.error("DB ERROR:", err);
                return res.status(500).json({ message: "Database error" });
            }

            res.json({ message: "Signup successful" });
        });

    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: "Server error" });
    }
});


app.get("/users", (req, res) => {
    db.query("SELECT id, name, email, created_at FROM users", (err, results) => {
        if (err) {
            res.send("Database error");
        } else {
            res.json(results);
        }
    });
});

// 🔴 CHANGED PORT HERE
app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});
