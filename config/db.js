const mysql = require('mysql2/promise');

// IMPORTANT: Do not hardcode DB credentials in code (safe for GitHub).
// Put your full connection string in .env as DATABASE_URL, e.g.:
// mysql://avnadmin:...@host:17630/defaultdb?ssl-mode=REQUIRED
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'Missing DATABASE_URL. Create a .env file and set DATABASE_URL to your MySQL connection string.'
  );
}

// Create a connection pool with SSL enabled.
// ssl-mode=REQUIRED in the URL means TLS is required; we allow self-signed chains by not rejecting.
const pool = mysql.createPool({
  uri: connectionString,
  ssl: {
    rejectUnauthorized: false
  },
  connectionLimit: 10
});

// Ensure that the users table exists
async function initDb() {
  const createUsersTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      userId VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      password VARCHAR(255) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(20) NOT NULL
    )
  `;

  try {
    const connection = await pool.getConnection();
    try {
      await connection.query(createUsersTableQuery);
      console.log('Database connected and users table is ready.');
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error connecting to the database or creating users table:', error.message);
  }
}

// Initialize DB on startup
initDb();

module.exports = pool;

