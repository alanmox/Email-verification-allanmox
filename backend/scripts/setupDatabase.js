require("dotenv").config();

const mysql = require("mysql2/promise");

const databaseName = process.env.DB_NAME || "allantech_auth";

const ensureColumn = async (connection, columnName, definition) => {
  const [rows] = await connection.query(
    `SELECT COUNT(*) AS count
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = ?
       AND TABLE_NAME = 'users'
       AND COLUMN_NAME = ?`,
    [databaseName, columnName]
  );

  if (!rows[0]?.count) {
    await connection.query(`ALTER TABLE users ADD COLUMN ${definition}`);
  }
};

const run = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${databaseName}\`;
     USE \`${databaseName}\`;
     CREATE TABLE IF NOT EXISTS users (
       id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
       username VARCHAR(100) NOT NULL,
       email VARCHAR(255) NOT NULL UNIQUE,
       password VARCHAR(255) NOT NULL,
       is_verified BOOLEAN NOT NULL DEFAULT false,
       verification_token VARCHAR(255) DEFAULT NULL,
       login_code VARCHAR(255) DEFAULT NULL,
       login_code_expiry DATETIME DEFAULT NULL,
       reset_token VARCHAR(255) DEFAULT NULL,
       reset_token_expiry DATETIME DEFAULT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );`
  );

  await connection.query(`USE \`${databaseName}\``);
  await ensureColumn(connection, "login_code", "login_code VARCHAR(255) DEFAULT NULL");
  await ensureColumn(
    connection,
    "login_code_expiry",
    "login_code_expiry DATETIME DEFAULT NULL"
  );

  await connection.end();
  console.log(`Database "${databaseName}" is ready.`);
};

run().catch((error) => {
  console.error("Database setup failed:", error.message);
  process.exit(1);
});
