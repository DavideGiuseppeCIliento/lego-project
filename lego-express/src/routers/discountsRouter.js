const express = require("express");
const router = express.Router();
const { index, show } = require("../controllers/discountsController");

// index promozioni
router.get("/", index);

// show promozione
router.get("/:id", show);

module.exports = router;
