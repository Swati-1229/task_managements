const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    TaskName: { type: String, required: true },
    // description: { type: String, required: true },
    // assigned: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    assignedTo: { type: String },
    // completed: { type: Boolean, default: false }
    // status: { type: String, default: 'In Progress' },
    // color: { type: String, default: 'secondary' }
});

module.exports = mongoose.model('Task', taskSchema);