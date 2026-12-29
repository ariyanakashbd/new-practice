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


const mailSenter = async (email,OTP,token) =>{
    try {
  const info = await transporter.sendMail({
    from: `"Example Team" <${process.env.SMTP_USER}>`, // sender address
    to: email, // list of recipients
    subject: "Hello", // subject line
     html: `<p>Your OTP </p>
    <h1>${OTP}</h1> 
    <a href="http://localhost:3000/verify-email/${token}">Click Here</a>`
  // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}

};

module.exports = mailSenter;