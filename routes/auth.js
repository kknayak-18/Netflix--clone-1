const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/db');

const router = express.Router();

// Registration handler
router.post('/register', async (req, res) => {
  const { userId, name, password, email, phone } = req.body;

  if (!userId || !name || !password || !email || !phone) {
    return res.status(400).send('All fields are required.');
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const insertQuery = `
      INSERT INTO users (userId, name, password, email, phone)
      VALUES (?, ?, ?, ?, ?)
    `;

    const connection = await pool.getConnection();
    try {
      await connection.execute(insertQuery, [userId, name, hashedPassword, email, phone]);
    } finally {
      connection.release();
    }

    // After successful registration, redirect to login page
    return res.redirect('/login');
  } catch (error) {
    if (error && error.code === 'ER_DUP_ENTRY') {
      return res.status(400).send('User ID already exists. Please choose a different one.');
    }
    console.error('Error during registration:', error.message);
    return res.status(500).send('An error occurred during registration.');
  }
});

// Login handler
router.post('/login', async (req, res) => {
  const { userId, password } = req.body;

  if (!userId || !password) {
    return res.status(400).send('Username and password are required.');
  }

  const selectQuery = `
    SELECT userId, name, password, email, phone
    FROM users
    WHERE userId = ?
  `;

  try {
    const connection = await pool.getConnection();
    let rows;
    try {
      const [result] = await connection.execute(selectQuery, [userId]);
      rows = result;
    } finally {
      connection.release();
    }

    if (!rows || rows.length === 0) {
      return res.status(401).send('Invalid Username or Password');
    }

    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).send('Invalid Username or Password');
    }

    // Successful login, redirect to deployed frontend
    return res.redirect('https://netflix-clone-ochre-tau.vercel.app/');
  } catch (error) {
    console.error('Error during login:', error.message);
    return res.status(500).send('An error occurred during login.');
  }
});

module.exports = router;

