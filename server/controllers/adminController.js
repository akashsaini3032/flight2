const Booking = require("../models/Booking");
const Flight = require("../models/Flight");

exports.getAllBookings = async (req,res) => {
    try{
        const bookings = await Booking.find().populate("user").populate("flight");
        res.json(bookings);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};
