const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to SQLite database
const db = new sqlite3.Database("./database.db");

// Create Employees table
db.run(`
CREATE TABLE IF NOT EXISTS employees (
    employee_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    department TEXT,
    total_positive_feedback INTEGER DEFAULT 0,
    stock_reward INTEGER DEFAULT 0
)
`);

// Create Feedback table
db.run(`
CREATE TABLE IF NOT EXISTS feedback (
    feedback_id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_employee TEXT,
    to_employee TEXT,
    feedback_text TEXT,
    feedback_type TEXT,
    date TEXT
)
`);

// API to add employee
app.post("/add-employee", (req, res) => {
    const { name, email, department } = req.body;
    db.run(
        `INSERT INTO employees (name, email, department) VALUES (?, ?, ?)`,
        [name, email, department],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ message: "Employee added successfully" });
            }
        }
    );
});


app.get("/employees", (req, res) => {
    db.all(`SELECT * FROM employees`, [], (err, rows) => {
        if (err) {
            res.status(400).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});