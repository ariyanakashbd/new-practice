const Todo = require('../models/todoModel');

const todoUpdate = async (req,res) =>{
    const {id} = req.params;

    const updateTodo = await Todo.findOneAndUpdate({_id : id},req.body,{
        returnDocument : 'after',
        runValidators : true,
    });


      if (!updateTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo Not Found"
        });
    };

    res.status(200).json({
        success : true,
        message : "Todo Updated",
        updateTodo
    });
};

module.exports = todoUpdate;