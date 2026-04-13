// const express = require('express');

// const mongoose = require('mongoose');
// const cors = require('cors');
// const authRoutes = require('./routes/auth');
// const taskRoutes = require('./routes/task');

// const app = express();
// const PORT = 3005;

// app.use(express.json());
// app.use(cors());

// mongoose.connect('mongodb://localhost:27017/task-manager', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// }).then(() => console.log('MongoDB connected')).catch(err => console.log(err));

// app.use('/auth', authRoutes)
// app.use('/task', taskRoutes)

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/task');

const app = express();
app.use(cors());
app.use(express.json());

// mongoose.connect('mongodb://localhost:27017/task-manager', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// }).then(() => console.log('MongoDB connected')).catch(err => console.log(err));
// mongoose.connect('mongodb://localhost:27017/task-manager', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
// mongoose.connect('mongodb://Swatikumari:Swati@123@localhost:27017/task-manager', {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
mongoose.connect('mongodb+srv://Swatikumari:Swati%40123@flipkartclone.fnwansw.mongodb.net/user',
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        tlsAllowInvalidHostnames: false,
    })
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
        console.error('MongoDB connection error:', err.message);  // Log connection error
        process.exit(1);  // Exit if connection fails
    });

// Routes
app.use('/auth', authRoutes);  // No authMiddleware applied here
app.use('/task', taskRoutes);  // authMiddleware will be applied here for task-related routes

const PORT = process.env.PORT || 3007;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));