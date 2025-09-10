const express = require("express");
const router = express.Router();

module.exports = (db, bcrypt, jwt) => {
  const SECRET = "supersecretkey";

  router.post("/login", (req, res) => {
    const { username, password } = req.body;
    db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(401).json({ error: "User not found" });

      bcrypt.compare(password, user.password, (err, match) => {
        if (match) {
          const token = jwt.sign({ role: user.role }, SECRET, { expiresIn: "1h" });
          res.json({ token, role: user.role });
        } else {
          res.status(401).json({ error: "Invalid password" });
        }
      });
    });
  });

  router.post("/change-password", (req, res) => {
    const { username, oldPassword, newPassword } = req.body;
    db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(401).json({ error: "User not found" });

      bcrypt.compare(oldPassword, user.password, (err, match) => {
        if (!match) return res.status(401).json({ error: "Old password incorrect" });

        bcrypt.hash(newPassword, 10, (err, hashed) => {
          if (err) return res.status(500).json({ error: err.message });
          db.run("UPDATE users SET password = ? WHERE username = ?", [hashed, username], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Password updated successfully" });
          });
        });
      });
    });
  });

  return router;
};
