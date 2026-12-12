import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

// Create the MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'teampulse_db',
  waitForConnections: true,
  connectionLimit: 10, // Max 10 concurrent connections in the pool
  queueLimit: 0        // Unlimited queue for waiting requests
});

// Test the connection immediately on startup
try {
  const connection = await pool.getConnection();
  console.log(`✅ Connected to MySQL Database: ${process.env.DB_NAME || 'teampulse_db'}`);
  connection.release(); // Return connection back to the pool
} catch (error) {
  console.error('❌ Failed to connect to MySQL Database:', error.message);
}

export default pool;