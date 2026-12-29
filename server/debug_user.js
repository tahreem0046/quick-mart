require('./env');
const mysql = require('mysql2/promise');
const fs = require('fs');

async function debugUser() {
    const logFile = 'user_debug_log.txt';
    const emailToCheck = process.argv[2] || process.env.DEBUG_EMAIL || 'user@example.com';

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'boult_db'
        });

        let output = `Checking for email: ${emailToCheck}\n`;

        // Check table structure
        const [columns] = await connection.query("SHOW COLUMNS FROM users");
        output += `Table Columns: ${columns.map(c => c.Field).join(', ')}\n`;

        // Check user
        const [rows] = await connection.query("SELECT * FROM users WHERE email = ?", [emailToCheck]);

        if (rows.length === 0) {
            output += 'User NOT FOUND in database.\n';
            // List all users to see if there's a typo
            const [allUsers] = await connection.query("SELECT email FROM users");
            output += `Existing users: ${allUsers.map(u => u.email).join(', ')}\n`;
        } else {
            output += 'User FOUND:\n';
            output += JSON.stringify(rows[0], null, 2);
        }

        await connection.end();
        fs.writeFileSync(logFile, output);
        console.log('Debug info written to ' + logFile);

    } catch (error) {
        fs.writeFileSync(logFile, `Error: ${error.message}`);
        console.error(error);
    }
}

debugUser();
