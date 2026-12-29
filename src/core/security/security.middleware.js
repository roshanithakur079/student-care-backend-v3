const jwt = require('jsonwebtoken');
const AppError = require('../errors/appError');

const protect = (req, res, next) => {
  try {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    // 2. Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');

    // 👇 Yeh line ensure karegi ki id chahe jo ho, req.user mein sahi se set ho jaye
    req.user = {
      id: decoded.id || decoded.userId || decoded._id,
      role: decoded.role,
      ...decoded
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Your token has expired! Please log in again.', 401));
    }
    return next(new AppError('Invalid token. Please log in again!', 401));
  }
};

const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
  };
};

module.exports = { protect, restrictTo };