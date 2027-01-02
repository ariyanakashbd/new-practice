
const Todo = require('../models/todoModel');
const { readSheet } = require("read-excel-file/node");

const schema = {
    task: {
        prop: "task",
        type: String,
        required: true,
    },
    description: {
        prop: "description",
        type: String,
    },
    priority: {
        prop: "priority",
        type: String,
    },
    status: {
        prop: "status",
        type: String,
    },
    date: {
        prop: "date",
        type: Date,
    },
    checklist: {
        prop: "checklist",
        type: String,
    },
    owner: {
        prop: "owner",
        type: String,
        required: true,
    },
    category: {
        prop: "category",
        type: String,
        required: true,
    },
    image: {
        prop: "image",
        type: String,
    }
};

const bulkUpload = async (req, res) => {

    const { objects } = await readSheet(req.file.path, { schema });

    const formdata = objects.map((item) => ({
        task: item.task.prop,
        description: item.description.prop,
        priority: item.priority.prop,
        status: item.status.prop,
        date: item.date.prop,
        checklist: JSON.parse(item.checklist.prop),
        owner: item.owner.prop,
        category: item.category.prop,
        image: item.image?.prop,
    }));

    console.log(formdata);
    
    await Todo.insertMany(formdata);

    res.status(200).json({
        success: true,
        message: "Data Uploaded"
    });

};

module.exports = bulkUpload;
