const User = require('../models/userModel');

const jwt = require('jsonwebtoken');

const otpVerifycation = async (req,res) =>{
   const {token, OTP} = req.body;

   if(!token){
    return res.status(400).json({
        success : false,
        message : "Invalid Token"
    });
   };

   const decoded = jwt.verify(token, process.env.JWT_SECRET);

   const data = await User.findOne({email : decoded.email});

   if(!data){
    return res.status(400).json({
        success : false,
        message : "User Not Found"
    });
   };

   if(data.otp == OTP){

    await User.findOneAndUpdate({email : decoded.email}, {isVerify : true, otp : ''});

   }else{
    return res.status(400).json({
        success : false,
        message : "Invalid Otp"
    });
   };

   return res.status(200).json({
        success : true,
        message : "User Is Verifyed"
    });

};

module.exports = otpVerifycation;