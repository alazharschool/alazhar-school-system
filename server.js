const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database setup
const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) console.error("DB Error:", err.message);
  else console.log("SQLite connected.");
});

// Auth Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes(db, bcrypt, jwt));

// Students Routes
const studentRoutes = require("./routes/students");
app.use("/api/students", studentRoutes(db));

// Teachers Routes
const teacherRoutes = require("./routes/teachers");
app.use("/api/teachers", teacherRoutes(db));

// Server
const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
