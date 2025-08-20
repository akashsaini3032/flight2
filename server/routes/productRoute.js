const express = require("express");
const router = express.Router();
const { addFlight, getFlights } = require("../controllers/flightController");
const { verifyToken, isAdmin } = require("../middlewares/auth");

router.post("/add", verifyToken, isAdmin, addFlight);
router.get("/", getFlights);

module.exports = router;
