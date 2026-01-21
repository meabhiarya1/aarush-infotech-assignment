module.exports = {
  wopiHostUrl: process.env.WOPI_HOST_URL || 'http://localhost:3000',
  officeOnlineUrl: process.env.OFFICE_ONLINE_URL || 'https://view.officeapps.live.com/op/embed.aspx',
  
  // WOPI protocol version
  wopiVersion: '2.0',
  
  // File storage path
  documentsPath: process.env.DOCUMENTS_PATH || './documents',
  
  // Supported file extensions
  supportedExtensions: ['.docx', '.xlsx', '.pptx'],
  
  // Token settings
  tokenExpiry: process.env.JWT_EXPIRY || '15m',
  
  // WOPI capabilities
  capabilities: {
    supportsLocks: true,
    supportsGetLock: true,
    supportsExtendedLockLength: true,
    supportsUpdate: false, // Set to true for editing
    userCanWrite: false    // Set to true for editing
  }
};
