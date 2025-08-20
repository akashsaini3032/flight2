const Razorpay = require("razorpay");
const Booking = require("../models/Booking");
const Flight = require("../models/Flight");

const instance = new Razorpay({
    key_id: process.env.KEY_ID,
    key_secret: process.env.KEY_SECRET
});

exports.createOrder = async (req,res) => {
    try{
        const { amount } = req.body;
        const options = {
            amount: amount,  // paise
            currency: "INR"
        };
        const order = await instance.orders.create(options);
        res.json(order);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};

exports.verifyPayment = async (req,res) => {
    try{
        const { flightId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const booking = new Booking({
            user: req.user.id,
            flight: flightId,
            paymentId: razorpay_payment_id,
            amount: req.body.amount
        });
        await booking.save();
        res.json({ message: "Booking successful", booking });
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};
