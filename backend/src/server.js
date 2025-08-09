const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const apiRoutes = require('./routes/api');
const logger = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Enhanced logging middleware
app.use((req, res, next) => {
    const start = Date.now();
    const originalSend = res.send;
    
    res.send = function(data) {
        const duration = Date.now() - start;
        logger.api(req.method, req.originalUrl, res.statusCode, {
            duration: `${duration}ms`,
            userAgent: req.get('User-Agent'),
            ip: req.ip || req.connection.remoteAddress,
            body: req.method !== 'GET' ? req.body : undefined
        });
        return originalSend.call(this, data);
    };
    
    next();
});

// Middleware
app.use(helmet());
app.use(cors({
    origin: [
        'http://localhost:4200', 
        'http://127.0.0.1:4200',
        'http://localhost:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:5174',
        '*',
    ],
    credentials: true
}));
app.use(morgan('dev')); // Changed to dev format for cleaner logs
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
    logger.info('Health check requested');
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'GreenSupply Carbon Ledger API'
    });
});

// API routes
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        availableEndpoints: [
            'GET /health',
            'POST /api/batch',
            'POST /api/transport',
            'POST /api/retail',
            'GET /api/summary',
            'POST /api/mint-nft/:batchId'
        ]
    });
});

// Start server
app.listen(PORT, () => {
    logger.startup(`GreenSupply Carbon Ledger API running on port ${PORT}`);
    
    logger.info('Server endpoints available', {
        health: `http://localhost:${PORT}/health`,
        api: `http://localhost:${PORT}/api`,
        endpoints: [
            'GET /health',
            'POST /api/batch',
            'POST /api/transport', 
            'POST /api/retail',
            'GET /api/summary',
            'POST /api/mint-nft/:batchId'
        ]
    });
    
    // Validate environment variables
    const requiredEnvVars = [
        'OPERATOR_ID',
        'OPERATOR_KEY',
        'HEDERA_TOPIC_ID',
        'PINATA_KEY',
        'PINATA_SECRET'
    ];
    
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
        logger.error('Missing required environment variables', null, {
            missing: missingVars,
            message: 'Please set these variables in your .env file',
            note: 'Some features will not work without proper credentials'
        });
        logger.warn('⚠️  Application may not function properly without all environment variables');
    } else {
        logger.success('All required environment variables are set', {
            mode: 'production',
            hedera: 'enabled',
            ipfs: 'enabled'
        });
    }
});

module.exports = app; 