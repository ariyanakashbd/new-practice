require('dotenv').config();
const express = require('express');
const app = express();
const dbConnect = require('./config/db');
const registrationConterller = require('./controller/registrationController');
const loginConteroller = require('./controller/loginController');
app.use(express.json());

app.post("/registration",registrationConterller);
app.post("/login",loginConteroller);


const port = process.env.PORT || 5000;
dbConnect()
app.listen(port, () =>{
    console.log('Server Runinng');    
});