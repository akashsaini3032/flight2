const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try{
        const { name, email, password } = req.body;
        const user = new User({ name, email, password });
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user) return res.status(404).json({ error: "User not found" });
        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({ error: "Invalid credentials" });
        const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.TOKEN_SECRET, { expiresIn: "7d" });
        res.json({ user, token });
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};
