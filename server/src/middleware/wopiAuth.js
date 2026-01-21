const tokenService = require('../services/tokenService');

/**
 * WOPI authentication middleware
 * Validates access token from query parameter or header
 */
const wopiAuth = (req, res, next) => {
  try {
    // Extract token
    const token = tokenService.extractToken(req);
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Access token required'
      });
    }

    // Verify token
    const decoded = tokenService.verifyToken(token);
    
    // Validate file ID matches token
    if (req.params.fileId && decoded.fileId !== req.params.fileId) {
      return res.status(403).json({
        success: false,
        error: 'Token does not match file ID'
      });
    }

    // Attach decoded token to request
    req.wopiAuth = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = wopiAuth;
