const fs = require('fs').promises;
const path = require('path');
const wopiConfig = require('../config/wopi.config');

class FileService {
  /**
   * Get file metadata
   * @param {string} fileId - File identifier
   * @returns {object} File metadata
   */
  async getFileInfo(fileId) {
    const filePath = this.getFilePath(fileId);
    
    try {
      const stats = await fs.stat(filePath);
      
      return {
        exists: true,
        name: path.basename(filePath),
        size: stats.size,
        extension: path.extname(filePath),
        lastModified: stats.mtime,
        path: filePath
      };
    } catch (error) {
      throw new Error(`File not found: ${fileId}`);
    }
  }

  /**
   * Read file contents
   * @param {string} fileId - File identifier
   * @returns {Buffer} File contents
   */
  async getFileContents(fileId) {
    const filePath = this.getFilePath(fileId);
    
    try {
      return await fs.readFile(filePath);
    } catch (error) {
      throw new Error(`Failed to read file: ${fileId}`);
    }
  }

  /**
   * Get full file path
   * @param {string} fileId - File identifier
   * @returns {string} Full file path
   */
  getFilePath(fileId) {
    // In production, implement proper file ID to path mapping
    // This is a simplified version for demo purposes
    return path.join(wopiConfig.documentsPath, `${fileId}.docx`);
  }

  /**
   * Check if file exists
   * @param {string} fileId - File identifier
   * @returns {boolean} File exists
   */
  async fileExists(fileId) {
    try {
      const filePath = this.getFilePath(fileId);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = new FileService();
