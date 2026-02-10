/**
 * Chitkara University Qualifier 1 - REST API
 * Main Application File
 * Date: February 10, 2026
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {
  generateFibonacci,
  filterPrimes,
  calculateHCF,
  calculateLCM,
  areAllIntegers
} = require('./utils/helpers');
const { getAIResponse } = require('./utils/ai');

const app = express();
const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'student@chitkara.edu.in';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

/**
 * POST /bfhl
 * Main endpoint for processing various computational requests
 */
app.post('/bfhl', async (req, res) => {
  try {
    const body = req.body;

    // Validate request body exists
    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        error: 'Request body is required'
      });
    }

    // Check for exactly one key
    const keys = Object.keys(body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: 'Request must contain exactly one key: fibonacci, prime, lcm, hcf, or AI'
      });
    }

    const key = keys[0];
    const value = body[key];
    let data;

    // Process based on key type
    switch (key) {
      case 'fibonacci':
        // Validate fibonacci input
        if (!Number.isInteger(value) || value < 0) {
          return res.status(400).json({
            is_success: false,
            error: 'fibonacci value must be a non-negative integer'
          });
        }

        if (value > 1000) {
          return res.status(400).json({
            is_success: false,
            error: 'fibonacci value too large (max: 1000)'
          });
        }

        data = generateFibonacci(value);
        break;

      case 'prime':
        // Validate prime input
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'prime value must be an array of integers'
          });
        }

        if (!areAllIntegers(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'prime array must contain only integers'
          });
        }

        data = filterPrimes(value);
        break;

      case 'lcm':
        // Validate lcm input
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'lcm value must be an array of integers'
          });
        }

        if (value.length === 0) {
          return res.status(400).json({
            is_success: false,
            error: 'lcm array cannot be empty'
          });
        }

        if (!areAllIntegers(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'lcm array must contain only integers'
          });
        }

        if (value.some(num => num === 0)) {
          return res.status(400).json({
            is_success: false,
            error: 'lcm array cannot contain zero'
          });
        }

        data = calculateLCM(value);
        break;

      case 'hcf':
        // Validate hcf input
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'hcf value must be an array of integers'
          });
        }

        if (value.length === 0) {
          return res.status(400).json({
            is_success: false,
            error: 'hcf array cannot be empty'
          });
        }

        if (!areAllIntegers(value)) {
          return res.status(400).json({
            is_success: false,
            error: 'hcf array must contain only integers'
          });
        }

        data = calculateHCF(value);
        break;

      case 'AI':
        // Validate AI input
        if (typeof value !== 'string' || value.trim().length === 0) {
          return res.status(400).json({
            is_success: false,
            error: 'AI value must be a non-empty string'
          });
        }

        if (value.length > 500) {
          return res.status(400).json({
            is_success: false,
            error: 'AI question too long (max: 500 characters)'
          });
        }

        if (!GEMINI_API_KEY) {
          return res.status(503).json({
            is_success: false,
            error: 'AI service not configured. Please set GEMINI_API_KEY in environment variables.'
          });
        }

        try {
          data = await getAIResponse(value, GEMINI_API_KEY);
        } catch (aiError) {
          return res.status(503).json({
            is_success: false,
            error: aiError.message || 'AI service unavailable'
          });
        }
        break;

      default:
        return res.status(400).json({
          is_success: false,
          error: `Invalid key: "${key}". Must be one of: fibonacci, prime, lcm, hcf, AI`
        });
    }

    // Return success response
    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: data
    });

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: 'Internal server error'
    });
  }
});

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

/**
 * Root endpoint - API information
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Chitkara University Qualifier 1 API',
    endpoints: {
      'POST /bfhl': 'Main computational endpoint',
      'GET /health': 'Health check endpoint'
    },
    documentation: 'See README.md for API documentation'
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    error: 'Endpoint not found'
  });
});

/**
 * Global error handler
 */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    is_success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
  console.log('Available endpoints:');
  console.log('  POST http://localhost:' + PORT + '/bfhl');
  console.log('  GET  http://localhost:' + PORT + '/health');
  console.log('');
  
  if (!GEMINI_API_KEY) {
    console.warn(' WARNING: GEMINI_API_KEY not set. AI endpoint will not work.');
  }
  
  if (OFFICIAL_EMAIL === 'student@chitkara.edu.in') {
    console.warn('WARNING: Using default email. Please set OFFICIAL_EMAIL in .env');
  }
});

module.exports = app;
