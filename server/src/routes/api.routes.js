const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');

/**
 * API Endpoints
 * Custom endpoints for application functionality
 */

// Create WOPI session
router.post('/wopi/session', sessionController.createSession);

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'WOPI server is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
