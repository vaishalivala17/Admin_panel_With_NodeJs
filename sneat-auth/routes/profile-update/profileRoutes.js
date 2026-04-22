const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Database = require('../../config/database');

const router = express.Router();

// Multer configuration for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WEBP are allowed'), false);
  }
};

const upload = multer({ 
  storage: storage, 
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Profile Page
router.get('/', (req, res) => {
  const user = Database.findUserById(req.userId);
  res.render('profile/profile', { user, success: null, error: null });
});

// Update Profile
router.post('/update', (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    
    // Validation
    if (!firstName || !lastName) {
      return res.render('profile/profile', { 
        user: Database.findUserById(req.userId),
        success: null, 
        error: 'First name and last name are required' 
      });
    }

    // Update user
    const updatedUser = Database.updateUser(req.userId, {
      firstName,
      lastName,
      email
    });

    res.render('profile/profile', { 
      user: updatedUser, 
      success: 'Profile updated successfully', 
      error: null 
    });
  } catch (err) {
    res.render('profile/profile', { 
      user: Database.findUserById(req.userId),
      success: null, 
      error: err.message 
    });
  }
});

// Upload Profile Image
router.post('/upload-image', upload.single('profileImage'), (req, res) => {
  try {
    if (!req.file) {
      return res.render('profile/profile', { 
        user: Database.findUserById(req.userId),
        success: null, 
        error: 'No file selected' 
      });
    }

    const fileName = req.file.filename;
    const updatedUser = Database.updateUser(req.userId, {
      profileImage: `/uploads/${fileName}`
    });

    res.render('profile/profile', { 
      user: updatedUser, 
      success: 'Profile image updated successfully', 
      error: null 
    });
  } catch (err) {
    res.render('profile/profile', { 
      user: Database.findUserById(req.userId),
      success: null, 
      error: err.message 
    });
  }
});

module.exports = router;
