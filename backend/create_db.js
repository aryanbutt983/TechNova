const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env'), override: true });

console.log("DB_PASSWORD is:", process.env.DB_PASSWORD);

(async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'amazon_clone'}\`;`);
    console.log('Database created or already exists');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
