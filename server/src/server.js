require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const corsConfig = require('./config/cors.config');
const wopiRoutes = require('./routes/wopi.routes');
const apiRoutes = require('./routes/api.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  crossOriginEmbedderPolicy: false
}));

// CORS configuration
app.use(cors(corsConfig));

// ngrok bypass middleware
app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
});

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Routes
app.use('/wopi', wopiRoutes);
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'WOPI Document Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      session: 'POST /api/wopi/session',
      checkFileInfo: 'GET /wopi/files/:fileId',
      getFile: 'GET /wopi/files/:fileId/contents'
    }
  });
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 WOPI Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 WOPI Host URL: ${process.env.WOPI_HOST_URL || 'http://localhost:3000'}`);
  console.log(`\n⚠️  Remember to start ngrok for Office Online integration:`);
  console.log(`   ngrok http ${PORT}\n`);
});
