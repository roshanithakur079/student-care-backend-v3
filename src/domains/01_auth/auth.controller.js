const authService = require('./auth.service');
const sendResponse = require('../../shared/utils/responseHandler');

class AuthController {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      sendResponse(res, 201, true, 'User registered successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      sendResponse(res, 200, true, 'Login successful', result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();