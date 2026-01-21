const tokenService = require('../services/tokenService');
const wopiService = require('../services/wopiService');
const fileService = require('../services/fileService');

class SessionController {
  /**
   * Create WOPI session - POST /api/wopi/session
   * Generates access token and viewer URL
   */
  async createSession(req, res, next) {
    try {
      const { fileId, userId = 'default-user' } = req.body;

      // Validate input
      if (!fileId) {
        return res.status(400).json({
          success: false,
          error: 'fileId is required'
        });
      }

      // Check if file exists
      const exists = await fileService.fileExists(fileId);
      if (!exists) {
        return res.status(404).json({
          success: false,
          error: 'File not found'
        });
      }

      // Generate access token
      const accessToken = tokenService.generateToken(fileId, userId, 'view');

      // Generate WOPI source URL
      const wopiSrc = `${process.env.WOPI_HOST_URL}/wopi/files/${fileId}`;

      // Generate Office Online viewer URL
      const viewerUrl = wopiService.generateViewerUrl(fileId, accessToken);

      res.json({
        success: true,
        data: {
          wopiSrc,
          accessToken,
          accessTokenTtl: 900000, // 15 minutes in milliseconds
          viewerUrl
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SessionController();
