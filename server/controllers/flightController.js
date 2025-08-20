const Flight = require("../models/Flight");

exports.addFlight = async (req,res) => {
    try{
        const flight = new Flight(req.body);
        await flight.save();
        res.status(201).json({ message: "Flight added successfully", flight });
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};

exports.getFlights = async (req,res) => {
    try{
        const { from, to } = req.query;
        let filter = {};
        if(from) filter.from = from;
        if(to) filter.to = to;
        const flights = await Flight.find(filter);
        res.json(flights);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};
