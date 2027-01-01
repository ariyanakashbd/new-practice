const Todo = require('../models/todoModel');

const deleteTodo = async (req,res) => {

    const {id} = req.params;

    const todoDelete = await Todo.findOneAndDelete({_id : id});

     if (!todoDelete) {
        return res.status(404).json({
            success: false,
            message: "Todo Not Found"
        });
    };

    res.status(200).json({
        success : true,
        message : "Delete Successfull",
        todoDelete
    });

};

module.exports = deleteTodo;