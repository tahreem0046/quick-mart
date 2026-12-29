require('./env');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
});

console.log('Attempting to connect to MySQL...');
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.message);
        process.exit(1);
    }
    console.log('Successfully connected to MySQL!');
    connection.end();
    process.exit(0);
});

// Timeout after 5 seconds
setTimeout(() => {
    console.error('Connection timed out after 5 seconds');
    process.exit(1);
}, 5000);
