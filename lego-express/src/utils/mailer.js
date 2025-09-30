const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendOrderConfirmationEmail(
  to,
  name,
  order_id,
  total_price,
  customer,
  items
) {
  const formattedItems = items
    .map((item) => {
      const subtotal = item.quantity * (item.price || 0);
      return `
        <li>
<strong>Set:</strong> ${item.code} - ${item.name}<br>
          Quantità: ${item.quantity}<br>
          Prezzo unitario: €${(item.price || 0).toFixed(2)}<br>
          Subtotale: €${subtotal.toFixed(2)}
        </li><br>
      `;
    })
    .join("");

  const mailOptions = {
    from: `"LEGO Store" <myfavoritelego@davidegiuseppeciliento.it>`,
    to,
    bcc: "d.g.ciliento@gmail.com",
    subject: `Conferma ordine #${order_id}`,
    html: `
      <h2>🎉 Grazie per il tuo ordine, ${name}!</h2>
      <p><strong>ID ordine:</strong> ${order_id}</p>
      <p><strong>Data ordine:</strong> ${new Date().toLocaleString("it-IT")}</p>
      <p><strong>Totale ordine:</strong> €${total_price.toFixed(2)}</p>

      <h3>📦 Articoli ordinati:</h3>
      <ul>
        ${formattedItems}
      </ul>

      <h3>📍 Dettagli cliente:</h3>
      <ul>
        <li><strong>Nome:</strong> ${customer.name} ${customer.lastname}</li>
        <li><strong>Indirizzo:</strong> ${customer.street}, ${customer.city}, ${
      customer.postal_code
    }, ${customer.country}</li>
        <li><strong>Email:</strong> ${customer.email}</li>
        <li><strong>Telefono:</strong> ${customer.phone_number}</li>
      </ul>

      <p>Riceverai una notifica quando il tuo ordine verrà elaborato.</p>
      <p>Grazie per aver scelto My Favorite Store ❤️</p>
    `,
  };

  const ownerMail = {
    from: `"LEGO Notifiche" <myfavoritelego@davidegiuseppeciliento.it>`,
    to: "ordini@davidegiuseppeciliento.it",
    subject: `Nuovo ordine ricevuto #${order_id}`,
    html: `
      <h2>🧾 Nuovo ordine ricevuto</h2>
      <p><strong>ID ordine:</strong> ${order_id}</p>
      <p><strong>Cliente:</strong> ${to}</p>
      <p><strong>Totale:</strong> €${total_price.toFixed(2)}</p>
    `,
  };

  try {
    const infoClient = await transporter.sendMail(mailOptions);
    console.log("✅ Email cliente inviata:", infoClient.response);
  } catch (err) {
    console.error("❌ Errore email cliente:", err);
  }

  await new Promise((res) => setTimeout(res, 500));

  try {
    const infoOwner = await transporter.sendMail(ownerMail);
    console.log("✅ Email proprietario inviata:", infoOwner.response);
  } catch (err) {
    console.error("❌ Errore email proprietario:", err);
  }
}

module.exports = {
  sendOrderConfirmationEmail,
};
