const express = require("express");
const router = express.Router();

module.exports = (db) => {
  router.get("/", (req, res) => {
    db.all("SELECT students.id, students.name, teachers.name as teacher FROM students LEFT JOIN teachers ON students.teacher_id = teachers.id", [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

  router.post("/", (req, res) => {
    const { name, teacher_id } = req.body;
    db.run("INSERT INTO students (name, teacher_id) VALUES (?, ?)", [name, teacher_id], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, teacher_id });
    });
  });

  return router;
};
