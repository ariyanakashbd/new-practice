const Todo = require('../models/todoModel');

const searchController = async (req,res) =>{
    const {search} = req.query;

    if(!search){
        return res.status(400).json({
            success : false,
            message : "Data Not Found",
        });
    };

    const data = await Todo.find({
       owner : req.body.owner,

        $or : [
            {
                task : {
                    $regex : search,
                    $options : "i",
                },
            },
            {
                description :{
                    $regex : search,
                    $options : "i",
                },
            },
            {
                priority : {
                    $regex : search,
                    $options : "i",
                },
            },
            {
                "checklist.subTask" :{
                    $regex : search,
                    $options : "i",
                },
            },
        ]
    });

    res.status(200).json({
        success : true,
        message : data,
    });
};

module.exports = searchController;