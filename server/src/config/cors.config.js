module.exports = {
  origin: [
    // Office Online domains
    'https://view.officeapps.live.com',
    'https://excel.officeapps.live.com',
    'https://powerpoint.officeapps.live.com',
    'https://word-view.officeapps.live.com',
    'https://word-edit.officeapps.live.com',
    
    // Frontend URL
    process.env.FRONTEND_URL || 'http://localhost:5173',
    
    // Allow localhost for development
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS', 'HEAD'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-WOPI-Override',
    'X-WOPI-Lock',
    'X-WOPI-ItemVersion',
    'ngrok-skip-browser-warning'
  ],
  exposedHeaders: [
    'X-WOPI-Lock',
    'X-WOPI-ItemVersion',
    'X-WOPI-LockFailureReason'
  ]
};
