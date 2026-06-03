const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      player_name,
      age,
      position,
      team_id
    } = req.body;

    const result = await pool.query(
      `INSERT INTO players
       (player_name, age, position, team_id)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [player_name, age, position, team_id]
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
    `SELECT
      players.*,
      teams.team_name
     FROM players
     LEFT JOIN teams
     ON players.team_id = teams.id`
  );

  res.json(result.rows);
});

module.exports = router;