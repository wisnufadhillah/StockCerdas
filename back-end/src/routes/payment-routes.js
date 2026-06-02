const express = require("express");
const { checkout, webhook, verify } = require("../controllers/payment-controller");

const router = express.Router();

router.post("/checkout", checkout);
router.post("/webhook", webhook);
router.post("/verify", verify);

module.exports = { paymentRoutes: router };
