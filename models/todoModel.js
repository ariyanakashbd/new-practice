const mongoose = require('mongoose');
const {Schema} = mongoose;

const todoSchema = new Schema({
    task : {
        type : String,
        required : true,
        unique : true,
    },
    description :{
         type : String,
         default : '',
    },
    priority :{
         type : String,
         enum : ['low', 'medium','high'],
         default : 'medium',
    },
   status :{
    type : String,
    enum : ['pending', 'in-progress', 'completed'],
    default : 'in-progress'
   },
   date :{
    type : Date,
    default : Date.now
   },
   checklist :{
    type :[
        {
            subTask :{
                type : String,
            },
            checked :{
                type : Boolean,
                default : false,
            }
        }
    ]
   },
   owner :{
    type : Schema.Types.ObjectId,
    ref : 'User',
    required : true,
   },
   category :{
    type : Schema.Types.ObjectId,
    ref : 'Categoty',
    required : true,
   },
   image : String,
});

module.exports = mongoose.model('Todo', todoSchema);