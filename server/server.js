const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    'https://sparkling-dragon-749242.netlify.app',
    'https://68de4d0adefa5556ac21b041--sparkling-dragon-749242.netlify.app'
  ],
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

// MongoDB connection string from environment variable
const MONGODB_URI = process.env.MONGODB_URI;

// Connect to MongoDB
let isConnected = false;

const connectDB = async () => {
  try {
    if (!isConnected) {
      await mongoose.connect(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      });
      isConnected = true;
      console.log('Connected to MongoDB successfully!');
    }
    return true;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    isConnected = false;
    return false;
  }
};

// User Schema
const userSchema = new mongoose.Schema({
  emailOrPhone: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    required: true
  }
});

const User = mongoose.model('User', userSchema);

// Sign In Route
app.post('/api/signin', async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    // Try to connect to MongoDB
    const isDbConnected = await connectDB();
    if (!isDbConnected) {
      return res.status(500).json({
        success: false,
        message: 'Database connection failed. Please try again later.'
      });
    }

    // Always create a new entry for every sign-in attempt
    console.log('Storing sign-in data...');
    const user = new User({
      emailOrPhone,
      password,
      createdAt: new Date() // Add timestamp for each attempt
    });
    await user.save();
    
    res.json({
      success: true,
      message: 'Sign-in data stored successfully!',
      user: {
        id: user._id,
        emailOrPhone: user.emailOrPhone,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Sign in error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error occurred'
    });
  }
});

// Get all users route (for testing purposes)
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }); // Exclude password from response
    res.json({
      success: true,
      users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Server error occurred'
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running successfully!',
    timestamp: new Date().toISOString()
  });
});

// Initial database connection attempt
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
});