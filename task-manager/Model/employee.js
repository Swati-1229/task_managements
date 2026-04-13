const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    // username: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    // status: { type: String },
    email: { type: String, required: true, unique: true },
    // department: { type: String, required: true },
    role: { type: String, default: 'user' } // 'admin' or 'user'
});

module.exports = mongoose.model('employee', employeeSchema);