const express = require("express");
const router = express.Router();
const { index, show } = require("../controllers/setsController");

// index assoluta
router.get("/", index);

// show single set
router.get("/:id", show);

module.exports = router;
