// db.js
const mysql = require("mysql2/promise");

// Load env variables
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "gramabot",
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0
});

module.exports = db;
