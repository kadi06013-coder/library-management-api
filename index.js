
require('dotenv').config();

const express = require('express');
const connectDB = require('./db/connect');

const app = express();
const bookRoutes = require('./Routes/bookroutes');
const authRoutes = require('./Routes/authRoutes');

app.use(express.json());
app.use('/api/auth', authRoutes);

app.use('/api/books', bookRoutes);


app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Library Management API'
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
