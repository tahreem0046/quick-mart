require('./env');
const mysql = require('mysql2/promise');

async function test() {
    console.log('Testing connection to MySQL at localhost:3306 with user root...');
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            connectTimeout: 2000
        });
        console.log('SUCCESS: Connected succes sfully!');
        await connection.end();
    } catch (err) {
        console.error('FAILURE: Could not connect to MySQL.');
        console.error('Error Code:', err.code);
        console.error('Error Message:', err.message);
    }
    process.exit();
}

test();
