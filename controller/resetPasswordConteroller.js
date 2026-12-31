const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const resetPassword = async (req,res) =>{
    const {token} = req.params;

    const {newPassword, newConfirmPassword} = req.body;

    if(!newPassword){
         return res.status(400).json({
            success : false,
            message : "Please Enter Your New Password",
        });
    }
    if(!newConfirmPassword){
         return res.status(400).json({
            success : false,
            message : "Please Enter Your New Confirm Password",
        });
    };

    if(newPassword !== newConfirmPassword){
         return res.status(400).json({
            success : false,
            message : "Password Not Match",
        });
    }

    if(!token){
        return res.status(400).json({
            success : false,
            message : "Invalid Token",
        });
    };

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const existUser = await User.findOne({email : decoded.email});

    if(!existUser){
         return res.status(400).json({
            success : false,
            message : "User Not Found",
        });
    };

    const passwordHash = bcrypt.hashSync(newPassword, 10);

    existUser.password = passwordHash;

    await existUser.save();

    return res.status(200).json({
            success : true,
            message : "Password Reset",
        });

};

module.exports = resetPassword;