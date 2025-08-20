const jwt = require("jsonwebtoken");

exports.verifyToken = (req,res,next) => {
    const authHeader = req.headers.authorization;
    if(!authHeader) return res.status(401).json({ error: "Unauthorized" });
    const token = authHeader.split(" ")[1];
    try{
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        res.status(401).json({ error: "Invalid Token" });
    }
};

exports.isAdmin = (req,res,next) => {
    if(req.user.isAdmin) next();
    else res.status(403).json({ error: "Admin access only" });
};
