const express = require('express');
const router = express.Router();
const wopiController = require('../controllers/wopiController');
const wopiAuth = require('../middleware/wopiAuth');

/**
 * WOPI Protocol Endpoints
 * These endpoints follow the Microsoft WOPI protocol specification
 */

// CheckFileInfo - Returns file metadata
router.get('/files/:fileId', wopiAuth, wopiController.checkFileInfo);

// GetFile - Returns file contents
router.get('/files/:fileId/contents', wopiAuth, wopiController.getFile);

module.exports = router;
