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
    SELECT lego_sets.*, discounts.name AS discount_name, discounts.description AS discount_description, discounts.rate, discounts.discountcode
    FROM discounts
    INNER JOIN lego_sets ON discounts.id = lego_sets.discount_id
    ORDER BY discounts.rate, lego_sets.price DESC
    LIMIT ? OFFSET ?
  `;

  connection.query(sql, [parseInt(limit), offset], (err, sets) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Errore nel recupero delle promozioni" });

    if (sets.length === 0) {
      return res.json({
        discounts: [],
        base_url: BASE_URL,
        page: parseInt(page),
        limit: parseInt(limit),
      });
    }

    const setIds = sets.map((set) => set.id);
    const placeholders = setIds.map(() => "?").join(",");

    const imagesSql = `SELECT * FROM images_set WHERE set_id IN (${placeholders})`;

    connection.query(imagesSql, setIds, (err, images) => {
      if (err) return res.status(500).json({ error: "Images query failed" });

      const imagesMap = {};
      images.forEach((img) => {
        if (!imagesMap[img.set_id]) imagesMap[img.set_id] = [];
        imagesMap[img.set_id].push({
          title: img.title,
          description: img.description,
          url: img.url,
        });
      });

      const result = sets.map((set) => ({
        id: set.id,
        discount_id: set.discount_id,
        theme_id: set.theme_id,
        name: set.name,
        code: set.code,
        year: set.year,
        price: set.price,
        created_at: set.created_at,
        bricks: set.bricks,
        age_range: set.age_range,
        description: set.description,
        discount_name: set.discount_name,
        discount_description: set.discount_description,
        rate: set.rate,
        discountcode: set.discountcode,
        images: imagesMap[set.id] || [],
      }));

      res.json({
        discounts: result,
        base_url: BASE_URL,
        page: parseInt(page),
        limit: parseInt(limit),
      });
    });
  });
}

function show(req, res) {
  const { id } = req.params;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "ID della promozione non valido" });
  }

  const sql = `
    SELECT lego_sets.*, discounts.name AS discount_name, discounts.description AS discount_description, discounts.rate, discounts.discountcode
    FROM discounts
    INNER JOIN lego_sets ON discounts.id = lego_sets.discount_id
    WHERE discounts.id = ?
  `;

  connection.query(sql, [id], (err, rows) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Errore nel recupero della promozione" });

    if (rows.length === 0)
      return res.status(404).json({ error: "Promozione non trovata" });

    const set = rows[0];

    //
    const imagesSql = `SELECT * FROM images_set WHERE set_id = ?`;

    connection.query(imagesSql, [set.id], (err, images) => {
      if (err)
        return res
          .status(500)
          .json({ error: "Errore nel recupero delle immagini" });

      const formattedImages = images.map((img) => ({
        title: img.title,
        description: img.description,
        url: img.url,
      }));

      res.json({
        discount: {
          id: set.id,
          discount_id: set.discount_id,
          theme_id: set.theme_id,
          name: set.name,
          code: set.code,
          year: set.year,
          price: set.price,
          created_at: set.created_at,
          bricks: set.bricks,
          age_range: set.age_range,
          description: set.description,
          discount_name: set.discount_name,
          discount_description: set.discount_description,
          rate: set.rate,
          discountcode: set.discountcode,
          images: formattedImages,
        },
        base_url: BASE_URL,
      });
    });
  });
}

module.exports = {
  index,
  show,
};
