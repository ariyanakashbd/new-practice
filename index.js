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
const deleteTodo = require('./controller/deleteConteroller');
const todoUpdate = require('./controller/todoUpdateConteroller');
const priorityConteroller = require('./controller/allPriorityConteroller');
const searchController = require('./controller/searchConteroller');
const bulkUpload = require('./controller/bulkUploadConteroller');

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
app.delete('/delete/todo/:id',security,deleteTodo);
app.post('/todo/update/:id',security,todoUpdate);
app.get('/all/todo/:priority',security,priorityConteroller);
app.post('/search',security,searchController);
app.post('/bulk/upload/:owner',upload.single('file'),bulkUpload);



const port = process.env.PORT || 5000;
dbConnect()
app.listen(port, () =>{
    console.log('Server Runinng');    
});