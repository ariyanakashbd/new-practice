const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mailSenter = require('../utils/nodemailer');


const loginConteroller = async (req,res) =>{
    const {email,password} = req.body;

    if(!email || !password ){
        return res.status(400).json({
            success : false,
            messaege : "Please Enter Your Email And Password ",
        });
    };
     
    const existUser = await User.findOne({email : email});

    if(!existUser){
        return res.status(400).json({
            success : false,
            messaege : "User Not Found",
        });
    };


    const accussToken = jwt.sign({
        fullName : existUser.fullName,
        email : existUser.email,
        role : existUser.role

    },process.env.JWT_SECRET,{
        expiresIn : "10d"
    }); 

     const isMatch = bcrypt.compareSync(password, existUser.password);

     if(!isMatch){
        return res.status(400).json({
            success : false,
            messaege : "Please Enter Your Valid Email Or Password",
        });
    };

    res.status(200).json({
        success : true,
        message : "Login Successfull",
        accussToken,
    });

};

module.exports = loginConteroller;