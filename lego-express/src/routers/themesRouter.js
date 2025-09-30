const express = require("express");
const router = express.Router();
const { index, show } = require("../controllers/themesController");

// index temi
router.get("/", index);

// show tema
router.get("/:id", show);

module.exports = router;
