const mongoose = require('mongoose');

const dbConnect = async () =>{
    mongoose.connect(process.env.MONGODB_URL)
    await console.log("Database Connected !");
    
};

module.exports = dbConnect;