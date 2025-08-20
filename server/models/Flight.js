const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema({
    flightName: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    category: { type: String, enum: ["business","economic"], required: true },
    price: { type: Number, required: true },
    seats: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Flight", flightSchema);
