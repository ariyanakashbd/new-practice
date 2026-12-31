const Category = require('../models/categoryModel');

const categoryConterller = async(req,res) =>{
    const {cateName, owner} = req.body;

    if(!cateName || !owner){
        return res.status(400).json({
            success : false,
            message : "required Category Name And Owner",
        });
    };

    const exsitCateName = await Category.findOne({cateName : cateName})

    if(exsitCateName){
        return res.status(400).json({
            success : false,
            message : "Category Name Already Exist",
        });
    };

    const createcat = new Category({
        cateName : cateName,
        owner : owner,
    });

    await createcat.save();

    res.status(201).json({
        success : true,
        message : 'Category Name Create',
    });
};

module.exports = categoryConterller;