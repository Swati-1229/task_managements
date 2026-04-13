const express = require('express');
const Task = require('../Model/task');
const User = require('../Model/user');
const authMiddleware = require('../Middleware/AuthMiddleware');

const router = express.Router();

// Create Task (Admin only)
// router.post('/addtask', authMiddleware, async (req, res) => {
router.post('/addtask', async (req, res) => {
    const { TaskName, assignedTo } = req.body;

    // if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Access denied' });

    try {
        // const user = await User.findById(assigned);
        // if (!user) return res.status(404).json({ msg: 'User not found' });

        // const newTask = new Task({ title, description, assigned: user._id });
        const newTask = new Task({ TaskName, assignedTo });

        await newTask.save();

        res.json(newTask);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get tasks for a user
router.get('/getalltask', async (req, res) => {
    try {
        // const tasks = await Task.find({ assigned: req.user.userId });
        const tasks = await Task.find()
        res.send(tasks)
        console.log(tasks)
        // res.json(tasks);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// router.get('/tasks/:assignedTo', async (req, res) => {
//     try {
//         const { assignedTo } = req.params;
//         const tasks = await Task.find({ assignedTo: assignedTo });
//         res.json(tasks);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// });



module.exports = router;