require('./env');
const mysql = require('mysql2/promise');

async function checkUsers() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'boult_db'
        });

        console.log('Connected to database.');

        const [rows] = await connection.query("SELECT id, email, name, phone, created_at FROM users");

        console.log('--- REGISTERED USERS ---');
        if (rows.length === 0) {
            console.log('No users found in the database.');
        } else {
            console.table(rows);
        }
        console.log('------------------------');

        await connection.end();
    } catch (error) {
        console.error('Error:', error.message);
    }
}

checkUsers();
