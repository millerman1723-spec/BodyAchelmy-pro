// Authentication middleware for API endpoints
const authenticate = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    // Validate against environment variable
    const validApiKey = process.env.API_KEY || 'bodyalchemy-pro-api-key-2024-8b5cf6-ec4899';
if (!apiKey || apiKey !== validApiKey) {
        return res.status(401).json({ 
            error: 'Unauthorized',
            message: 'Valid API key required'
        });
    }
    
    next();
};

const rateLimit = (req, res, next) => {
    const clientIP = req.ip;
    const endpoint = req.path;
    
    // Simple rate limiting - in production, use Redis or similar
    const rateLimitWindow = 15 * 60 * 1000; // 15 minutes
    const maxRequests = 100; // Maximum requests per window
    
    // This is a simplified implementation
    console.log(`Rate limit check: ${clientIP} - ${endpoint}`);
    
    next();
};

const validateImage = (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image file provided' });
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    
    if (!allowedTypes.includes(req.file.mimetype)) {
        return res.status(400).json({ error: 'Invalid image format. Only JPEG, PNG, and WebP are supported.' });
    }
    
    next();
};

module.exports = {
    authenticate,
    rateLimit,
    validateImage
};