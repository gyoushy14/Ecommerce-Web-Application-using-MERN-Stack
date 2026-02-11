const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { errorHandler } = require('./middlewares/errorHandler');
const routes = require('./routes');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

app.use(helmet());
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB();

// API Routes
app.use('/api', routes); // Base route prefix /api

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;
