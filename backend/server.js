const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { createDefaultAdmin } = require('./config/defaultAdmin');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    // Connect DB
    await connectDB();

    // Create default admin AFTER DB connection
    await createDefaultAdmin();

    // Routes
    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/complaints', require('./routes/complaintRoutes'));
    app.use('/api/staff', require('./routes/staffRoutes'));
    app.use('/api/admin', require('./routes/adminRoutes'));

    // Test route
    app.get('/', (req, res) => {
      res.json({ message: 'Community Complaint Management API' });
    });

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server failed to start:', error.message);
    process.exit(1);
  }
};

startServer();
