const express = require("express");
const router = express.Router();
const { store } = require("../controllers/ordersController");

// Store (orders);
router.post("/orders", store);

module.exports = router;
