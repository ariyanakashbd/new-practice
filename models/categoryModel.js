const mongoose = require('mongoose');
const {Schema} = mongoose;

const categorySchema = new Schema({
    cateName : {
        type : String,
        required : true,
        unique : true,
    },
    description :{
         type : String,
         default : '',
    },
    color :{
         type : String,
         default : '#3d3d',
    },
 
   owner :{
    type : Schema.Types.ObjectId,
    ref : 'User',
    required : true,
   },
  
});

module.exports = mongoose.model('Category', categorySchema);