const fileService = require('./fileService');
const wopiConfig = require('../config/wopi.config');

class WopiService {
  /**
   * Generate CheckFileInfo response (WOPI protocol)
   * @param {string} fileId - File identifier
   * @param {string} userId - User identifier
   * @returns {object} CheckFileInfo response
   */
  async generateCheckFileInfo(fileId, userId) {
    const fileInfo = await fileService.getFileInfo(fileId);
    
    // WOPI CheckFileInfo response structure
    return {
      // Basic file properties
      BaseFileName: fileInfo.name,
      OwnerId: userId,
      Size: fileInfo.size,
      UserId: userId,
      Version: fileInfo.lastModified.getTime().toString(),
      
      // User metadata
      UserFriendlyName: 'Document Viewer User',
      
      // User permissions
      UserCanWrite: wopiConfig.capabilities.userCanWrite,
      UserCanNotWriteRelative: true,
      
      // WOPI capabilities
      SupportsExtendedLockLength: wopiConfig.capabilities.supportsExtendedLockLength,
      SupportsGetLock: wopiConfig.capabilities.supportsGetLock,
      SupportsLocks: wopiConfig.capabilities.supportsLocks,
      SupportsUpdate: wopiConfig.capabilities.supportsUpdate,
      
      // URLs
      HostEditUrl: '',
      HostViewUrl: `${wopiConfig.wopiHostUrl}/wopi/files/${fileId}`,
      
      // Additional properties
      SHA256: '', // Optional: file hash
      LastModifiedTime: fileInfo.lastModified.toISOString()
    };
  }

  /**
   * Generate Office Online viewer URL
   * @param {string} fileId - File identifier
   * @param {string} accessToken - WOPI access token
   * @returns {string} Office Online viewer URL
   */
  generateViewerUrl(fileId, accessToken) {
    const wopiSrc = encodeURIComponent(
      `${wopiConfig.wopiHostUrl}/wopi/files/${fileId}`
    );
    
    return `${wopiConfig.officeOnlineUrl}?src=${wopiSrc}&access_token=${accessToken}`;
  }
}

module.exports = new WopiService();
