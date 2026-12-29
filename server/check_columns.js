require('./env');
const mysql = require('mysql2/promise');

async function checkColumns() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'boult_db'
        });

        const [columns] = await connection.query("SHOW COLUMNS FROM users");
        console.table(columns);

        await connection.end();
    } catch (error) {
        console.error('Error:', error.message);
    }
}

checkColumns();
