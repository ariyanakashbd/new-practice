const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const otpGenerator = require('otp-generator');
const mailSenter = require('../utils/nodemailer');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registrationConterller = async (req,res) =>{
    const {fullName,email,password,confirmPassword,terms,isVerify,otp,role} = req.body;

    if(!fullName || !email || !password || ! confirmPassword || !terms){
        return res.status(400).json({
            success : false,
            messaege : "Please Fill The All Filed !",
        });
    };

    if(password.length < 6){
        return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters"
    });
    }
    if(password !== confirmPassword){
        return res.status(400).json({
            success : false,
            messaege : "Password not match",
        });
    };

    if(password >= 6){}

    if(!emailRegex.test(email)){
        return res.status(400).json({
            success : false,
            messaege : "Please Enter Your Valid Email",
        });
    };
     
    const existUser = await User.findOne({email : email});

    if(existUser){
        return res.status(400).json({
            success : false,
            messaege : "User Already Exist",
        });
    };

    const passwordHash = bcrypt.hashSync(password, 10);


    const OTP = await otpGenerator.generate(6,{
        upperCaseAlphabets : false,
        lowerCaseAlphabets : false,
        specialChars : false,
        digits : true,
    });

    await User.create({
        fullName,
        email,
        password : passwordHash,
        terms,
        isVerify : false,
        otp : OTP,
        role : "viewer"
    });

    const token = jwt.sign({
        email : email
    },process.env.JWT_SECRET,{
        expiresIn : "1d"
    }); 
   
    await mailSenter(email,OTP,token);

    res.status(201).json({
        success : true,
        message : "Registration Successfull",
    });

};

module.exports = registrationConterller;