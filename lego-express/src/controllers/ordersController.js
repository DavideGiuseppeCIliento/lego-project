const connection = require("../data/db");
const { sendOrderConfirmationEmail } = require("../utils/mailer");

require("dotenv").config();
const BASE_URL = process.env.BASE_URL;

// Store
function store(req, res) {
  const { customer, items } = req.body;

  if (!customer || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Dati mancanti o non validi" });
  }

  const {
    name,
    lastname,
    street,
    city,
    postal_code,
    country,
    email,
    phone_number,
  } = customer;

  // Inserisce il cliente
  const insertCustomerSql = `
    INSERT INTO customers (name, lastname, street, city, postal_code, country, email, phone_number)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const customerValues = [
    name,
    lastname,
    street,
    city,
    postal_code,
    country,
    email,
    phone_number,
  ];

  connection.query(insertCustomerSql, customerValues, (err, customerResult) => {
    if (err)
      return res.status(500).json({ error: "Errore inserimento cliente" });

    const customer_id = customerResult.insertId;

    // Ottiene i prezzi dei set
    const setIds = items.map((item) => item.set_id);
    const placeholders = setIds.map(() => "?").join(",");

    const setsSql = `SELECT 
  lego_sets.id, 
  lego_sets.code, 
  lego_sets.name, 
  lego_sets.price, 
  discounts.rate AS discount_rate,
  (
    SELECT url 
    FROM images_set 
    WHERE images_set.set_id = lego_sets.id 
    ORDER BY images_set.id ASC 
    LIMIT 1
  ) AS image_url
FROM lego_sets
LEFT JOIN discounts ON lego_sets.discount_id = discounts.id
WHERE lego_sets.id IN (${placeholders})
`;

    connection.query(setsSql, setIds, (err, setRows) => {
      if (err)
        return res
          .status(500)
          .json({ error: "Errore nel recupero dei prezzi dei set" });

      const priceMap = {};
      const codeMap = {};
      const nameMap = {};
      const imageMap = {};

      setRows.forEach((row) => {
        const basePrice = parseFloat(row.price);
        const discountRate = row.discount_rate
          ? parseFloat(row.discount_rate)
          : 0;
        const finalPrice = basePrice * (1 - discountRate / 100);

        priceMap[row.id] = finalPrice;
        codeMap[row.id] = row.code;
        nameMap[row.id] = row.name;
        imageMap[row.id] = row.image_url;
      });

      let total_price = 0;
      for (const item of items) {
        const price = priceMap[item.set_id];
        const code = codeMap[item.set_id];

        if (price === undefined || code === undefined) {
          console.error("Set non trovato o incompleto:", {
            set_id: item.set_id,
            price,
            code,
          });

          return res.status(400).json({
            error: `Set ID ${item.set_id} non trovato o senza codice`,
          });
        }
        item.name = nameMap[item.set_id];
        item.image_url = imageMap[item.set_id];

        item.price = price;
        item.code = code;
        total_price += price * item.quantity;
      }

      // Ora che abbiamo total_price, inseriamo l’ordine
      const insertOrderSql = `
  INSERT INTO orders (customer_id, status, total_price, created_at)
  VALUES (?, ?, ?, NOW())
`;

      connection.query(
        insertOrderSql,
        [customer_id, "pending", total_price],
        (err, orderResult) => {
          if (err)
            return res.status(500).json({ error: "Errore inserimento ordine" });

          const order_id = orderResult.insertId;

          const cartValues = items.map((item) => [
            order_id,
            item.set_id,
            item.quantity,
          ]);

          const insertCartItemsSql = `
      INSERT INTO cart_items (order_id, set_id, quantity)
      VALUES ?
    `;

          connection.query(insertCartItemsSql, [cartValues], (err) => {
            if (err)
              return res
                .status(500)
                .json({ error: "Errore inserimento articoli nel carrello" });

            res.status(201).json({
              message: "Ordine creato con successo",
              order_id,
              customer_id,
              total_price,
              status: "pending",
            });

            sendOrderConfirmationEmail(
              email,
              name,
              order_id,
              total_price,
              customer,
              items
            );
            console.log(
              `📧 Email di conferma inviata a ${email} per l'ordine #${order_id}`
            );
          });
        }
      );
    });
  });
}

module.exports = { store };
