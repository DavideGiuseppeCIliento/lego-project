const connection = require("../data/db");

require("dotenv").config();
const BASE_URL = process.env.BASE_URL;

function index(req, res) {
  // validatori

  function isValidThemeId(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 1 && num <= 20;
  }

  function isValidYear(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 1975 && num <= 2026;
  }

  function isValidBricks(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 8 && num <= 10000;
  }
  function isValidAge(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 1 && num <= 18;
  }

  function isValidPrice(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 1 && num <= 1000;
  }

  function isValidPageOrLimit(value) {
    if (!/^\d+$/.test(value)) return false;
    const num = parseInt(value);
    return num >= 1 && num <= 1000;
  }

  const {
    page = 1,
    limit = 100,
    search = "",
    sort = "year",
    order = "desc",
    discount_id,
    theme_id,
    code,
    year,
    created_at,
    min_bricks,
    max_bricks,
    age_range,
    min_price,
    max_price,
  } = req.query;

  const pageNum = isValidPageOrLimit(page) ? parseInt(page) : 1;
  const limitNum = isValidPageOrLimit(limit) ? parseInt(limit) : 100;
  const offset = (pageNum - 1) * limitNum;

  const filters = [];
  const values = [];

  // Filtri dinamici
  if (search) {
    filters.push("lego_sets.name LIKE ?");
    values.push(`%${search.trim().substring(0, 100)}%`);
  }

  if (discount_id && /^\d+$/.test(discount_id)) {
    filters.push("lego_sets.discount_id = ?");
    values.push(discount_id);
  }

  if (theme_id) {
    const themeIds = theme_id
      .split(",")
      .map((id) => id.trim())
      .filter(isValidThemeId);
    if (themeIds.length === 0) {
      return res.status(400).json({ error: "Invalid theme_id(s)" });
    }
    const placeholders = themeIds.map(() => "?").join(", ");
    filters.push(`lego_sets.theme_id IN (${placeholders})`);
    values.push(...themeIds);
  }

  if (code) {
    filters.push("lego_sets.code LIKE ?");
    values.push(`%${code.trim().substring(0, 50)}%`);
  }

  if (year && isValidYear(year)) {
    filters.push("lego_sets.year = ?");
    values.push(year);
  } else if (year) {
    return res.status(400).json({ error: "Invalid year" });
  }

  if (min_bricks && isValidBricks(min_bricks)) {
    filters.push("lego_sets.bricks >= ?");
    values.push(min_bricks);
  } else if (min_bricks) {
    return res.status(400).json({ error: "Invalid min_bricks" });
  }

  if (max_bricks && isValidBricks(max_bricks)) {
    filters.push("lego_sets.bricks <= ?");
    values.push(max_bricks);
  } else if (max_bricks) {
    return res.status(400).json({ error: "Invalid max_bricks" });
  }

  if (age_range && isValidAge(age_range)) {
    filters.push("lego_sets.age_range LIKE ?");
    values.push(`%${age_range.trim().substring(0, 20)}%`);
  } else if (age_range) {
    return res.status(400).json({ error: "Invalid age_range" });
  }

  if (min_price && isValidPrice(min_price)) {
    filters.push("lego_sets.price >= ?");
    values.push(Number(min_price)); // sempre Number() per sicurezza
  } else if (min_price) {
    return res.status(400).json({ error: "Invalid min_price" });
  }

  if (max_price && isValidPrice(max_price)) {
    filters.push("lego_sets.price <= ?");
    values.push(Number(max_price));
  } else if (max_price) {
    return res.status(400).json({ error: "Invalid max_price" });
  }

  const whereClause = filters.length ? `WHERE ${filters.join(" AND ")}` : "";

  const validSortFields = [
    "lego_sets.id",
    "lego_sets.discount_id",
    "lego_sets.theme_id",
    "lego_sets.code",
    "lego_sets.name",
    "lego_sets.price",
    "lego_sets.year",
    "lego_sets.created_at",
    "lego_sets.bricks",
    "lego_sets.age_range",
    "discounts.rate",
  ];

  const sortMappings = {
    id: "lego_sets.id",
    discount_id: "lego_sets.discount_id",
    theme_id: "lego_sets.theme_id",
    code: "lego_sets.code",
    name: "lego_sets.name",
    price: "lego_sets.price",
    year: "lego_sets.year",
    created_at: "lego_sets.created_at",
    bricks: "lego_sets.bricks",
    age_range: "lego_sets.age_range",
    discount_rate: "discounts.rate",
  };

  const mappedSort = sortMappings[sort] || "lego_sets.name";
  const sortField = validSortFields.includes(mappedSort)
    ? mappedSort
    : "lego_sets.name";

  const sortOrder = order.toLowerCase() === "desc" ? "DESC" : "ASC";

  const dataSql = `
    SELECT lego_sets.*, discounts.rate AS discount_rate
    FROM lego_sets
    LEFT JOIN discounts ON lego_sets.discount_id = discounts.id
    ${whereClause}
    ORDER BY ${sortField} ${sortOrder}
    LIMIT ? OFFSET ?
  `;

  const countSql = `SELECT COUNT(*) AS total FROM lego_sets ${whereClause}`;

  connection.query(countSql, values, (err, countResult) => {
    if (err) return res.status(500).json({ error: "Count query failed" });

    const total = countResult[0].total;
    const totalPages = Math.ceil(total / limitNum);

    connection.query(dataSql, [...values, limitNum, offset], (err, sets) => {
      if (err) return res.status(500).json({ error: "Data query failed" });

      if (sets.length === 0) {
        return res.json({
          data: [],
          total,
          page: pageNum,
          totalPages,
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
          images: imagesMap[set.id] || [],
        }));

        res.json({
          data: result,
          total,
          page: pageNum,
          totalPages,
        });
      });
    });
  });
}

// Show
function show(req, res) {
  const id = req.params.id;

  const sql = `
    SELECT lego_sets.*,
           images_set.title AS image_title,
           images_set.description AS image_description,
           images_set.url AS image_url,
           discounts.rate AS discount_rate,
           themes.title AS theme_name
    FROM lego_sets 
    LEFT JOIN images_set ON lego_sets.id = images_set.set_id
    LEFT JOIN discounts ON lego_sets.discount_id = discounts.id
    LEFT JOIN themes ON lego_sets.theme_id = themes.id
  WHERE lego_sets.id = ?`;

  connection.query(sql, id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query failed" });
    }
    if (results.length === 0)
      return res.status(404).json({ error: "Set not found" });
    const setsMap = {};

    results.forEach((row) => {
      const setId = row.id;

      if (!setsMap[setId]) {
        setsMap[setId] = {
          id: row.id,
          discount_id: row.discount_id,
          theme_id: row.theme_id,
          name: row.name,
          code: row.code,
          year: row.year,
          price: row.price,
          created_at: row.created_at,
          bricks: row.bricks,
          age_range: row.age_range,
          description: row.description,
          discount_rate: row.discount_rate,
          theme_name: row.theme_name,
          images: [],
        };
      }

      if (row.image_url) {
        setsMap[setId].images.push({
          title: row.image_title,
          description: row.image_description,
          url: row.image_url,
        });
      }
    });

    const legoSet = Object.values(setsMap);
    res.json(legoSet);
  });
}

module.exports = { index, show };
