const express = require('express');
const Database = require('../../config/database');

const router = express.Router();

// Password Reset Request Page
router.get('/forgot', (req, res) => {
  res.render('password-reset/forgot-password', { message: null, error: null });
});

// Password Reset Request Post
router.post('/forgot', (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.render('password-reset/forgot-password', { 
        message: null, 
        error: 'Email is required' 
      });
    }

    const user = Database.findUserByEmail(email);
    if (!user) {
      // For security, don't reveal if email exists
      return res.render('password-reset/forgot-password', { 
        message: 'If an account exists with this email, you will receive a reset link', 
        error: null 
      });
    }

    res.render('password-reset/forgot-password', { 
      message: 'If an account exists with this email, you will receive a reset link', 
      error: null 
    });
  } catch (err) {
    res.render('password-reset/forgot-password', { 
      message: null, 
      error: err.message 
    });
  }
});

// Reset Password Page
router.get('/reset/:email', (req, res) => {
  const { email } = req.params;
  const user = Database.findUserByEmail(email);
  
  if (!user) {
    return res.status(404).render('404');
  }

  res.render('password-reset/reset-password', { email, error: null });
});

// Reset Password Post
router.post('/reset/:email', (req, res) => {
  try {
    const { email } = req.params;
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // Find user
    const user = Database.findUserByEmail(email);
    if (!user) {
      return res.status(404).render('404');
    }

    // Verify old password
    if (!Database.verifyPassword(oldPassword, user.password)) {
      return res.render('password-reset/reset-password', { 
        email, 
        error: 'Current password is incorrect' 
      });
    }

    // Validation
    if (!newPassword || !confirmPassword) {
      return res.render('password-reset/reset-password', { 
        email, 
        error: 'All fields are required' 
      });
    }

    if (newPassword !== confirmPassword) {
      return res.render('password-reset/reset-password', { 
        email, 
        error: 'Passwords do not match' 
      });
    }

    if (newPassword.length < 6) {
      return res.render('password-reset/reset-password', { 
        email, 
        error: 'Password must be at least 6 characters' 
      });
    }

    // Update password
    Database.updatePassword(user.id, newPassword);

    res.render('password-reset/reset-password', { 
      email, 
      error: 'Password reset successfully. Please login with your new password.' 
    });
  } catch (err) {
    res.render('password-reset/reset-password', { 
      email: req.params.email, 
      error: err.message 
    });
  }
});

module.exports = router;
