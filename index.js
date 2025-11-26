 

const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const { db, generateToken } = require("./for.js");


// ---------------------- REGISTER ------------------------
app.post("/register", (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.json({ message: "All fields required" });
    }

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, password, role], (err, result) => {
        if (err) return res.json({ error: err });
        res.json({ message: "User Registered Successfully" });
    });
});


// ---------------------- LOGIN ------------------------
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=? AND password=?";
    db.query(sql, [email, password], (err, data) => {
        if (err) return res.json({ error: err });

        if (data.length === 0) {
            return res.json({ message: "Invalid Credentials" });
        }

        const user = data[0]; 

        res.json({
            message: "Login Success",
            token: token,
            role: user.role
        });
    });
});


// ---------------------- SELLER AREA ------------------------
app.get("/seller-area", (req, res) => {
    const token = req.headers["authorization"];

    if (!token) {
        return res.json({ message: "Token Required" });
    }

    try {
        const user = jwt.verify(token, "SECRET123");   

        if (user.role !== "seller") {
            return res.json({ message: "Seller only access" });
        }

        res.json({ message: "Welcome Seller" });

    } catch (error) {
        res.json({ message: "Invalid Token" });
    }
});


// ---------------------- CUSTOMER AREA ------------------------



// ---------------------- SERVER ------------------------
app.listen(3000, () => console.log("Server running on 3000"));
