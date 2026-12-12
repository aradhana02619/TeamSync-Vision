import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './src/config/db.js';
import taskRoutes from './src/routes/taskRoutes.js';
import dashboardRoutes from './src/routes/dashboardRoutes.js';
import projectRoutes from './src/routes/projectRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
// 1. Load environment variables from .env
dotenv.config();

// 2. Initialize the Express application
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Core Middleware
app.use(cors()); // Allows our React frontend on port 5173 to communicate with this server
app.use(express.json()); // Parses incoming JSON data in request bodies

// 4. Health Check Route (Test Endpoint)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'TeamPulse API Server is live and running!',
    timestamp: new Date().toISOString()
  });
});
// 5. API Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/users', userRoutes);
// 5. Start the HTTP listener
app.listen(PORT, () => {
  console.log(`🚀 TeamPulse Backend Server is running on: http://localhost:${PORT}`);
});