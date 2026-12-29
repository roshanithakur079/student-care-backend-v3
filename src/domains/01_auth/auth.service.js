
const jwt = require('jsonwebtoken');
const authRepo = require('./auth.repository');
const AppError = require('../../core/errors/appError');

class AuthService {

  // 1. Student Registration
  async register(userData) {
    const { name, email, password } = userData || {};

    // Required fields validation
    if (
      typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password
    ) {
      throw new AppError(
        'Name, email and password are required',
        400
      );
    }

    // Password validation
    if (password.length < 6) {
      throw new AppError(
        'Password must be at least 6 characters',
        400
      );
    }

    // Email validation
    const normalizedEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      throw new AppError('Please enter a valid email', 400);
    }

    // Check existing user
    const existingUser = await authRepo.findUserByEmail(
      normalizedEmail
    );

    if (existingUser) {
      throw new AppError(
        'Email already registered. Please login.',
        400
      );
    }

    // Create student account
    // Public registration cannot assign admin or faculty role
    const user = await authRepo.createUser({
      name: name.trim(),
      email: normalizedEmail,
      password: password,
      role: 'student'
    });

    // Generate JWT token
    const token = this.generateToken(user._id, user.role);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };
  }

  // 2. Student Login
  async login(email, password) {

    if (
      typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password
    ) {
      throw new AppError(
        'Email and password are required',
        400
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await authRepo.findUserByEmail(
      normalizedEmail
    );

    if (!user || !(await user.comparePassword(password))) {
      throw new AppError(
        'Invalid email or password',
        401
      );
    }

    const token = this.generateToken(user._id, user.role);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };
  }

  // 3. Generate JWT Token
  generateToken(userId, role) {

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new AppError(
        'JWT_SECRET is not configured',
        500
      );
    }

    return jwt.sign(
      {
        id: userId,
        role: role
      },
      secret,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
      }
    );
  }
}

module.exports = new AuthService();
