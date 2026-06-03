const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { team_name, coach_name, sport_type } = req.body;

    const result = await pool.query(
      `INSERT INTO teams
       (team_name, coach_name, sport_type)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [team_name, coach_name, sport_type]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

router.get("/", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM teams ORDER BY id"
  );

  res.json(result.rows);
});

module.exports = router;