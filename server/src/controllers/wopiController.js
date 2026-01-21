const wopiService = require('../services/wopiService');
const fileService = require('../services/fileService');

class WopiController {
  /**
   * CheckFileInfo endpoint - GET /wopi/files/:fileId
   * Returns file metadata required by WOPI protocol
   */
  async checkFileInfo(req, res, next) {
    try {
      const { fileId } = req.params;
      const { userId } = req.wopiAuth;

      // Generate CheckFileInfo response
      const fileInfo = await wopiService.generateCheckFileInfo(fileId, userId);

      // Set WOPI required headers
      res.set({
        'X-WOPI-ItemVersion': fileInfo.Version,
        'Content-Type': 'application/json'
      });

      res.json(fileInfo);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GetFile endpoint - GET /wopi/files/:fileId/contents
   * Returns binary file contents
   */
  async getFile(req, res, next) {
    try {
      const { fileId } = req.params;

      // Get file info and contents
      const fileInfo = await fileService.getFileInfo(fileId);
      const fileContents = await fileService.getFileContents(fileId);

      // Set WOPI required headers
      res.set({
        'Content-Type': 'application/octet-stream',
        'Content-Length': fileInfo.size,
        'Content-Disposition': 'inline',
        'X-WOPI-ItemVersion': fileInfo.lastModified.getTime().toString()
      });

      res.send(fileContents);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new WopiController();
