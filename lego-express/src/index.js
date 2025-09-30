require("dotenv").config();

const mailer = require("nodemailer");
const cors = require("cors");
const express = require("express");
const app = express();
const port = process.env.PORT;
const fEApp = process.env.FRONT_END_APP;

const connection = require("./data/db");
const setsRouter = require("./routers/setsRouter.js");
const notFound = require("./middlewares/notFound.js");
const errorsHandler = require("./middlewares/errorsHandler.js");
const ordersRouter = require("./routers/ordersRouter.js");
const themesRouter = require("./routers/themesRouter.js");
const discountsRouter = require("./routers/discountsRouter.js");

app.use(cors({ origin: `${fEApp}` })); // middleware cors
app.use(express.static("public")); // middleware assets statici
app.use(express.json()); // middleware body parser

app.get("/", (req, res) => {
  res.json({ message: "Server del mio ecommerce" });
});

app.use("/sets", setsRouter);
app.use("/", ordersRouter);
app.use("/themes", themesRouter);
app.use("/discounts", discountsRouter);

app.use(errorsHandler); // middleware error 500

app.use(notFound); // middleware error 404

app.listen(port, () => {
  console.log(`Il server è in ascolto sulla porta ${port}`);
});
