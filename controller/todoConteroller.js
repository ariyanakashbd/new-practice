const Todo = require('../models/todoModel');

const todoCreateConteroller = async (req,res) =>{
    const {task, description, priority, status, date, checklist, owner, category, image} = req.body;

    if(!task || !owner || !category){
        return res.status(400).json({
            success : false,
            message : "Task, Owner and Categoty required",
        });
    };

    await Todo.create({
        task, 
        description, 
        priority, 
        status, 
        date, 
        checklist, 
        owner, 
        category, 
        image : req.file.path
    });

    res.status(201).json({
        success : true,
        message : "Todo Create Successfull"
    });

};

module.exports = todoCreateConteroller;