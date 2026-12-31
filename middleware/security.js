const User = require('../models/userModel');
const jwt = require('jsonwebtoken')

const security = async (req,res,next) =>{
    const token = req.headers.authorization;

    if(!token){
        return res.status(400).json({
            success : false,
            message : "Invalid Token",
        });
    };

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if(decoded.role !== 'admin'){
         return res.status(400).json({
            success : false,
            message : "You Are Not Authorized",
        });
    }else{
        next();
    };
};

module.exports = security;