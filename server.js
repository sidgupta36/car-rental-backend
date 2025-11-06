const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const path = require('path');

// --- Import Database & Routes ---
const connectDB = require('./config');
const authRoutes = require('./routes/auth');
const carRoutes = require('./routes/cars');
const bookingRoutes = require('./routes/bookings'); // Mission 7 Import

const app = express();
const port = 8080;

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Serve Static Image Files ---
// This line makes your 'uploads' folder public so the frontend can see the images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Connect to Database ---
connectDB();

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes); // Mission 7 Route

// --- Test Route ---
app.get('/api/test', (req, res) => {
  res.json({ message: "Hello from the backend! Mission 1 is a success." });
});

// --- Start the Server ---
app.listen(port, () => {
  console.log(`Backend server is live on http://localhost:${port}`);
});