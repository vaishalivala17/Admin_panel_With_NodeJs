const express = require('express');
const Database = require('../../config/database');

const router = express.Router();

// Register Page
router.get('/register', (req, res) => {
  if (req.cookies.userId) {
    return res.redirect('/dashboard');
  }
  res.render('auth/register', { error: null });
});

// Register Post
router.post('/register', (req, res) => {
  try {
    const { email, password, confirmPassword, firstName, lastName } = req.body;

    // Validation
    if (!email || !password || !confirmPassword) {
      return res.render('auth/register', { error: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.render('auth/register', { error: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.render('auth/register', { error: 'Password must be at least 6 characters' });
    }

    // Create user
    const user = Database.createUser(email, password, firstName, lastName);

    // Set cookies
    res.cookie('userId', user.id, { maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.cookie('user', user.email, { maxAge: 7 * 24 * 60 * 60 * 1000 });

    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/register', { error: err.message });
  }
});

// Login Page
router.get('/login', (req, res) => {
  if (req.cookies.userId) {
    return res.redirect('/dashboard');
  }
  res.render('auth/login', { error: null });
});

// Login Post
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.render('auth/login', { error: 'Email and password are required' });
    }

    // Find user
    const user = Database.findUserByEmail(email);
    if (!user) {
      return res.render('auth/login', { error: 'Invalid email or password' });
    }

    // Verify password
    if (!Database.verifyPassword(password, user.password)) {
      return res.render('auth/login', { error: 'Invalid email or password' });
    }

    // Set cookies
    res.cookie('userId', user.id, { maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.cookie('user', user.email, { maxAge: 7 * 24 * 60 * 60 * 1000 });

    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/login', { error: err.message });
  }
});

module.exports = router;
