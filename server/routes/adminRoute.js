const express = require("express");
const router = express.Router();
const { getAllBookings } = require("../controllers/adminController");
const { verifyToken, isAdmin } = require("../middlewares/auth");

router.get("/bookings", verifyToken, isAdmin, getAllBookings);

module.exports = router;
