const connection = require("../data/db");
require("dotenv").config();
const BASE_URL = process.env.BASE_URL;

function index(req, res) {
  const { page = 1, limit = 100 } = req.query;

  // Validazione dei parametri di paginazione
  if (!/^\d+$/.test(page) || !/^\d+$/.test(limit)) {
    return res
      .status(400)
      .json({ error: "Parametri di paginazione non validi" });
  }

  const offset = (parseInt(page) - 1) * parseInt(limit);

  const sql = `
    SELECT id, title, description, image
    FROM themes
    ORDER BY title ASC
    LIMIT ? OFFSET ?
  `;

  connection.query(sql, [parseInt(limit), offset], (err, rows) => {
    if (err)
      return res.status(500).json({ error: "Errore nel recupero dei temi" });

    res.json({
      themes: rows,
      base_url: BASE_URL,
      page: parseInt(page),
      limit: parseInt(limit),
    });
  });
}

function show(req, res) {
  const { id } = req.params;
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "ID del tema non valido" });
  }

  const sql = `
    SELECT id, title, description, image
    FROM themes
    WHERE id = ?
  `;

  connection.query(sql, [id], (err, rows) => {
    if (err)
      return res.status(500).json({ error: "Errore nel recupero del tema" });
    if (rows.length === 0)
      return res.status(404).json({ error: "Tema non trovato" });

    res.json({
      theme: rows[0],
      base_url: BASE_URL,
    });
  });
}

module.exports = {
  index,
  show,
};
