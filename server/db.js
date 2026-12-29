require('./env');
const mysql = require('mysql2/promise');
const mysqlSync = require('mysql2');

const pool = mysqlSync.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'boult_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const promisePool = pool.promise();

async function initializeDatabase() {
  console.log('Initializing database connection...');
  let connection;
  try {
    // Attempt connection with 3s timeout
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      connectTimeout: 3000
    });

    console.log('Connected to MySQL server.');

    await connection.query(`CREATE DATABASE IF NOT EXISTS boult_db`);
    console.log('Database boult_db created or already exists.');

    await connection.end();

    // Now use the pool to create tables
    await promisePool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255),
        phone VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Users table created or already exists.');

    // Check for missing columns and add them if necessary
    const [columns] = await promisePool.query("SHOW COLUMNS FROM users");
    const columnNames = columns.map(col => col.Field);

    if (!columnNames.includes('name')) {
      console.log('Adding missing column: name');
      await promisePool.query("ALTER TABLE users ADD COLUMN name VARCHAR(255)");
    }

    if (!columnNames.includes('phone')) {
      console.log('Adding missing column: phone');
      await promisePool.query("ALTER TABLE users ADD COLUMN phone VARCHAR(20)");
    }

    if (!columnNames.includes('created_at')) {
      console.log('Adding missing column: created_at');
      await promisePool.query("ALTER TABLE users ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP");
    }

    console.log('Database schema verification completed.');

  } catch (error) {
    console.error('CRITICAL: Database initialization failed.');
    console.error('Reason:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('HELP: Is your MySQL server running on localhost:3306?');
    }
  }
}

initializeDatabase();

module.exports = promisePool;
