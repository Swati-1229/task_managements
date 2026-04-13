const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // username: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' } // 'admin' or 'user'
});

module.exports = mongoose.model('User', userSchema);