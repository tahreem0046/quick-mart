require('./env');
const mysql = require('mysql2/promise');

async function verify() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'boult_db'
        });

        console.log('Connected to database.');

        const [rows] = await connection.query("SHOW TABLES LIKE 'users'");

        if (rows.length > 0) {
            console.log('Table "users" exists.');

            const [columns] = await connection.query("SHOW COLUMNS FROM users");
            console.log('Columns in "users" table:');
            columns.forEach(col => console.log(`- ${col.Field} (${col.Type})`));

        } else {
            console.error('Table "users" does NOT exist.');
        }

        await connection.end();
    } catch (error) {
        console.error('Verification failed:', error.message);
    }
}

verify();
