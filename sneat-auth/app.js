const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const authMiddleware = require('./middleware/authMiddleware');
const authRoutes = require('./routes/authentication/authRoutes');
const profileRoutes = require('./routes/profile-update/profileRoutes');
const passwordRoutes = require('./routes/password-reset/passwordRoutes');

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/auth', authRoutes);
app.use('/profile', authMiddleware, profileRoutes);
app.use('/password', passwordRoutes);

// Dashboard - Protected Route
app.get('/dashboard', authMiddleware, (req, res) => {
  res.render('dashboard', { user: req.user });
});

// Home Page - Redirect based on auth status
app.get('/', (req, res) => {
  if (req.user) {
    return res.redirect('/dashboard');
  }
  res.render('home');
});

// Logout
app.get('/logout', (req, res) => {
  res.clearCookie('user');
  res.clearCookie('userId');
  res.redirect('/');
});

// 404 Page
app.use((req, res) => {
  res.status(404).render('404');
});

console.log('Starting server...', process.env.PORT);
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
