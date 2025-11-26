
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");

// ---------------- DATABASE CONNECTION ----------------
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "Mall"
});

db.connect((err) => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// ---------------- TOKEN GENERATOR ----------------
function generateToken(user) {
    return jwt.sign(
        { id: user.id, role: user.role },   
        "SECRET123",                        
        { expiresIn: "1d" }                
    );
}

module.exports = { db, generateToken };
