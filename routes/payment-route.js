const express = require("express");
const router = express.Router();
const payment = require("../controllers/payment-controller");

router.post("/create-order", payment);

module.exports = router;
