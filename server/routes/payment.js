const express = require("express");
const router = express.Router();
const { createOrder, verifyPayment } = require("../controllers/paymentController");
const { verifyToken } = require("../middlewares/auth");

router.post("/createOrder", verifyToken, createOrder);
router.post("/verify", verifyToken, verifyPayment);

module.exports = router;
