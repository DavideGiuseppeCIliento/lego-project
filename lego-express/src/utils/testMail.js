require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  logger: true,
  debug: true,
});

const mailOptions = {
  from: `"Test LEGO" <${process.env.EMAIL_USER}>`,
  to: "myfavoritelego@davidegiuseppeciliento.it", // puoi usare una tua mail test qualunque
  bcc: "d.g.ciliento@gmail.com", // qui testiamo il BCC
  subject: "TEST BCC BREVO",
  html: `<p>Questa è una mail di test con BCC.</p>`,
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("❌ Errore invio:", err);
  } else {
    console.log("✅ Email inviata:", info.response);
  }
});
