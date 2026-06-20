import mysql from 'mysql2';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Create a connection pool to the MySQL database using environment variables
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port:3306
});

// Wrap query function for easier usage using promise-based API
const promisePool = pool.promise(); // Use promise-based API

// Test the connection
const testConnection = async () => {
  try {
    const [rows] = await promisePool.query('SELECT 1');
    console.log('Connected to the MySQL database');
  } catch (err) {
    console.error('Connection error:', err.stack);
  }
};

// Call the test connection function to verify connection
testConnection();

// Export the promisePool for use in other parts of the app
export default promisePool;
