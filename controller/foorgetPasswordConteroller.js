const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});


const forgotPasswoed = async (req,res) =>{

    const {email} = req.params;

    const existingUser = await User.findOne({email : email});

    if(!existingUser){
        return res.status(400).json({
            success : false,
            message : "User Not Found",
        });
    };

    const token = jwt.sign({
        email : email,
    },process.env.JWT_SECRET,{
        expiresIn : '1d'
    });

    try {
    const info = await transporter.sendMail({
    from:`"Example Team" <${process.env.SMTP_USER}>`, // sender address
    to: email, // list of recipients
    subject: "Hello", // subject line
    html: ` <a href="http://localhost:3000/reset-password/${token}"> Reset Password </a>`, // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);

}

res.status(200).json({
    sucess : true,
    message : "Please Check Your Email ",
    token
});



};

module.exports = forgotPasswoed;