const Database = require('../config/database');

const authMiddleware = (req, res, next) => {
  const userId = req.cookies.userId;
  
  if (!userId) {
    return res.redirect('/auth/login');
  }

  try {
    const user = Database.findUserById(userId);
    if (!user) {
      res.clearCookie('user');
      res.clearCookie('userId');
      return res.redirect('/auth/login');
    }

    // Attach user to request
    req.user = user;
    req.userId = userId;
    next();
  } catch (err) {
    res.clearCookie('user');
    res.clearCookie('userId');
    res.redirect('/auth/login');
  }
};

module.exports = authMiddleware;
