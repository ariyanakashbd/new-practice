const Todo = require('../models/todoModel');

const getTodo = async (req,res) =>{
    const data = await Todo.find({});

    res.status(200).json({
        success : true,
        message : "Get Todo Done",
        data
    });

};

module.exports = getTodo;