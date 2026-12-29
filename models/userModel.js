const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    fullName :{
        type : String,
        required : true,
        trim : true,
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        trim : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
        minlength: 6,
    },
    terms :{
        type : Boolean,
        required : true,
    },
    isVerify :{
        type : Boolean,
        default : false,

    },
    otp :{
        type : String,
        default : "",
    },
    role :{
        type : String,
        enum : ["admin","editor","viewer"],
        default : 'viewer',
    }
},{timestamps : true,});

module.exports = mongoose.model('User',userSchema);