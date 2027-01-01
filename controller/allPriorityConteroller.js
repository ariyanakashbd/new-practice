const Todo = require('../models/todoModel');

const priorityConteroller = async (req,res) =>{
    const {priority} = req.body;

    const data = await Todo.findOne({priority : priority});

    if(!data){
        return res.status(400).json({
            success : false,
            message : "Tado Not Found"
        });
    };

    res.status(200).json({
            success : true,
            message : data
        });
};

module.exports = priorityConteroller;