const User = require('../models/userModel');
const otpGenerator = require('otp-generator');
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});


const resentOtp = async (req,res) => {
    const {email} = req.body;

    const existUser = await User.findOne({email : email});

    if(!existUser){
        return res.status(400).json({
            success : false,
            message : "User Not Found",
        });

    };

    const otp = otpGenerator.generate(6,{
        upperCaseAlphabets : false,
        lowerCaseAlphabets :false,
        specialChars : false,
        digits : true,
    });

     try {
      const info = await transporter.sendMail({
        from: `"Example Team" <${process.env.SMTP_USER}>`, // sender address
        to: email, // list of recipients
        subject: "Hello", // subject line
         html: `<p>Your OTP </p>
        <h1>${otp}</h1> `
      // HTML body
      });
    
      console.log("Message sent: %s", info.messageId);

      existUser.otp = otp;

      await existUser.save();

      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
      console.error("Error while sending mail:", err);
    };
    res.status(200).json({
            success : true,
            message : "Check Your Email",
        });
};

module.exports = resentOtp;
