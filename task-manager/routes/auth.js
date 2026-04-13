const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../Model/user');
const authMiddleware = require('../Middleware/AuthMiddleware');
const Employee = require('../Model/employee');
// const employee = require('../Model/employee');

const router = express.Router();

// User Signup
router.post('/signup', async (req, res) => {
    const { firstName, lastName, role, email, password } = req.body;
    console.log("ghjkl", req.body)
    try {
        // let user = await User.findOne({ email });
        // if (user) return res.status(400).json({ msg: 'User already exists' });

        let user = new User({ firstName, lastName, role, email, password });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = { userId: user._id, role: user.role };
        const token = jwt.sign(payload, 'jwtSecret', { expiresIn: '1h' });

        res.json({ token });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});


// User Login
// router.post('/login', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         const user = await User.findOne({ email });
//         if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

//         const payload = { userId: user._id, role: user.role };
//         const token = jwt.sign(payload, 'jwtSecret', { expiresIn: '1h' });

//         res.json({ token });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server error');
//     }
// });
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password (compare hashed password)
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Create JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, 'secretKey', { expiresIn: '1h' });

    // Send token and role back to client
    res.json({ token, role: user.role, id: user._id });
});

router.get('/userdata/:id', async (req, res) => {
    const taskId = (req.params.id); // Extract the id from the route parameters

    try {
        // Use taskId directly in findById
        const user = await User.findById(taskId).select('-password');
        console.log("user", user);

        if (!user) return res.status(404).json({ msg: 'User not found' });

        res.json(user);
        console.log(res);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

router.post('/addemployee', async (req, res) => {
    const { firstName, role, email, } = req.body;

    // Basic validation
    if (!firstName || !role || !email) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    let i = 0;
    let newEmployee = new Employee({
        id: i + 1,
        firstName,
        role,
        email,
        // department,
        // status,
    });
    await newEmployee.save();
    res.status(201).json(newEmployee);
});

router.get('/listofemployee', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (err) {
        console.error('Error fetching employees:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/getemployee/:id', async (req, res) => {
    const { id } = req.params;
    console.log("id", id)

    try {
        const employee = await Employee.findOne({ _id: (id) }); // Convert ID to number if needed
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (err) {
        console.error('Error fetching employee:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.delete('/deleteemployee/:id', async (req, res) => {
    try {
        const employeeId = req.params.id;
        const result = await Employee.findByIdAndDelete(employeeId);

        if (result) {
            res.status(200).json({ message: 'Employee deleted successfully' });
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting employee', error });
    }
});


router.put('/updateemployee/:id', async (req, res) => {
    const { id } = req.params;
    const { firstName, role, email } = req.body;

    // Basic validation
    if (!firstName || !role || !email) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Find and update the employee
        const updatedEmployee = await Employee.findOneAndUpdate(
            { _id: (id) },
            { firstName, role, email },
            { new: true, runValidators: true }
        );

        if (!updatedEmployee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        res.status(200).json(updatedEmployee);
    } catch (err) {
        console.error('Error updating employee:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});



module.exports = router;