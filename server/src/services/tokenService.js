const jwt = require('jsonwebtoken');
const wopiConfig = require('../config/wopi.config');

class TokenService {
  /**
   * Generate WOPI access token
   * @param {string} fileId - File identifier
   * @param {string} userId - User identifier
   * @param {string} permissions - Access permissions (view/edit)
   * @returns {string} JWT token
   */
  generateToken(fileId, userId, permissions = 'view') {
    const payload = {
      fileId,
      userId,
      permissions,
      iat: Math.floor(Date.now() / 1000)
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: wopiConfig.tokenExpiry
    });
  }

  /**
   * Verify and decode WOPI access token
   * @param {string} token - JWT token
   * @returns {object} Decoded token payload
   */
  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  /**
   * Extract token from request
   * @param {object} req - Express request object
   * @returns {string|null} Token
   */
  extractToken(req) {
    // Check query parameter (standard WOPI approach)
    if (req.query.access_token) {
      return req.query.access_token;
    }

    // Check Authorization header as fallback
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }

    return null;
  }
}

module.exports = new TokenService();
