const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306,
    ssl: {
        ca: fs.readFileSync('./global-bundle.pem')
    },
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
});

module.exports = db;
