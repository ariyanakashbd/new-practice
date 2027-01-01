require('dotenv').config();
const express = require('express');
const app = express();
const dbConnect = require('./config/db');
const registrationConterller = require('./controller/registrationController');
const loginConteroller = require('./controller/loginController');
const otpVerifycation = require('./controller/otpVerifycation');
const forgotPasswoed = require('./controller/foorgetPasswordConteroller');
const resetPassword = require('./controller/resetPasswordConteroller');
const resentOtp = require('./controller/resentOtp');
const categoryConterller = require('./controller/categoryController');
const todoCreateConteroller = require('./controller/todoConteroller');
const multer  = require('multer');
const security = require('./middleware/security');
const getTodo = require('./controller/allTodoGet');

app.use(express.json());
app.use('/uploads', express.static('uploads'));


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {

      cb(null, Date.now() + '-' + file.originalname)
  }
});

const upload = multer({ storage: storage })

app.post("/registration",registrationConterller);
app.post("/login",loginConteroller);
app.post("/user-verify",otpVerifycation);
app.post('/forgot/password/:email',forgotPasswoed);
app.post('/reset-password/:token',resetPassword);
app.post('/resent/otp',resentOtp);
app.post('/category/create',security,categoryConterller);
app.post('/todo/create',security,upload.single('image'), todoCreateConteroller);
app.get('/get/todo',security, getTodo);



const port = process.env.PORT || 5000;
dbConnect()
app.listen(port, () =>{
    console.log('Server Runinng');    
});