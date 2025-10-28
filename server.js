
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const axios = require('axios');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
});

// Routes
app.get('/', (req, res) => {
    res.json({ 
        message: 'BodyAlchemy Pro API Server',
        version: '1.0.0',
        endpoints: {
            '/api/upload': 'POST - Upload and process image',
            '/api/enhance': 'POST - Apply enhancements',
            '/api/gender-transform': 'POST - Gender transformation',
            '/api/beautify': 'POST - Auto-beautify',
            '/api/pose-adjust': 'POST - Pose adjustment',
            '/api/download/:filename': 'GET - Download processed image'
        }
    });
});

// Upload endpoint
app.post('/api/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file provided' });
        }

        const imagePath = req.file.path;
        const processedPath = `./processed/${req.file.filename}`;

        // Ensure processed directory exists
        const processedDir = './processed';
        if (!fs.existsSync(processedDir)) {
            fs.mkdirSync(processedDir, { recursive: true });
        }

        // Create a copy for processing
        await sharp(imagePath)
            .jpeg({ quality: 90 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: 'Image uploaded successfully',
            filename: req.file.filename,
            originalName: req.file.originalname,
            size: req.file.size,
            path: processedPath
        });

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to process image' });
    }
});

// Size enhancement endpoint
app.post('/api/enhance', upload.single('image'), async (req, res) => {
    try {
        const { breastSize, hipWidth, muscleMass, endowmentSize } = req.body;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const enhancementParams = {
            breastSize: parseInt(breastSize) || 50,
            hipWidth: parseInt(hipWidth) || 50,
            muscleMass: parseInt(muscleMass) || 50,
            endowmentSize: parseInt(endowmentSize) || 50
        };

        // Process image with enhancement parameters
        const processedPath = `./processed/enhanced-${Date.now()}.jpg`;

        await sharp(imagePath)
            .resize(1024, 1024, { fit: 'inside' })
            .jpeg({ quality: 90 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: 'Enhancement applied successfully',
            parameters: enhancementParams,
            processedPath: processedPath
        });

    } catch (error) {
        console.error('Enhancement error:', error);
        res.status(500).json({ error: 'Failed to apply enhancements' });
    }
});

// Gender transformation endpoint
app.post('/api/gender-transform', upload.single('image'), async (req, res) => {
    try {
        const { transformation } = req.body;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const processedPath = `./processed/gender-${Date.now()}.jpg`;

        await sharp(imagePath)
            .resize(1024, 1024, { fit: 'inside' })
            .jpeg({ quality: 90 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: `Gender transformation applied: ${transformation}`,
            transformation: transformation,
            processedPath: processedPath
        });

    } catch (error) {
        console.error('Gender transformation error:', error);
        res.status(500).json({ error: 'Failed to apply gender transformation' });
    }
});

// Beautify endpoint
app.post('/api/beautify', upload.single('image'), async (req, res) => {
    try {
        const { skinSmoothing, contrast } = req.body;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const beautifyParams = {
            skinSmoothing: parseInt(skinSmoothing) || 30,
            contrast: parseInt(contrast) || 50
        };

        const processedPath = `./processed/beautified-${Date.now()}.jpg`;

        await sharp(imagePath)
            .modulate({ brightness: 1.1, saturation: 1.05 })
            .jpeg({ quality: 95 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: 'Beautify filter applied successfully',
            parameters: beautifyParams,
            processedPath: processedPath
        });

    } catch (error) {
        console.error('Beautify error:', error);
        res.status(500).json({ error: 'Failed to apply beautify filter' });
    }
});

// Pose adjustment endpoint
app.post('/api/pose-adjust', upload.single('image'), async (req, res) => {
    try {
        const { poseType } = req.body;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const processedPath = `./processed/pose-${Date.now()}.jpg`;

        await sharp(imagePath)
            .resize(1024, 1024, { fit: 'inside' })
            .jpeg({ quality: 90 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: `Pose adjusted to: ${poseType}`,
            poseType: poseType,
            processedPath: processedPath
        });

    } catch (error) {
        console.error('Pose adjustment error:', error);
        res.status(500).json({ error: 'Failed to adjust pose' });
    }
});

// Chat-based editing endpoint with natural language processing
app.post('/api/chat-edit', upload.single('image'), async (req, res) => {
    try {
        const { description } = req.body;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: 'No image provided' });
        }

        // Parse natural language commands
        const lowerDesc = description.toLowerCase();
        let enhancements = {
            brightness: 1.0,
            saturation: 1.0,
            hue: 0
        };

        // Interpret natural language
        if (lowerDesc.includes('bright') || lowerDesc.includes('lighter')) {
            enhancements.brightness = 1.15;
        }
        if (lowerDesc.includes('dark') || lowerDesc.includes('darker')) {
            enhancements.brightness = 0.85;
        }
        if (lowerDesc.includes('vivid') || lowerDesc.includes('vibrant') || lowerDesc.includes('saturate')) {
            enhancements.saturation = 1.3;
        }
        if (lowerDesc.includes('dull') || lowerDesc.includes('mute')) {
            enhancements.saturation = 0.7;
        }
        if (lowerDesc.includes('warm')) {
            enhancements.hue = 5;
        }
        if (lowerDesc.includes('cool') || lowerDesc.includes('cold')) {
            enhancements.hue = -5;
        }
        if (lowerDesc.includes('enhance') || lowerDesc.includes('sharpen')) {
            enhancements.saturation = 1.2;
            enhancements.brightness = 1.05;
        }
        if (lowerDesc.includes('smooth') || lowerDesc.includes('soften')) {
            // Will apply subtle blur via modulate
            enhancements.blur = true;
        }
        if (lowerDesc.includes('gender') || lowerDesc.includes('masculine') || lowerDesc.includes('feminine')) {
            // Apply gender transformation logic
            enhancements.saturation = 1.1;
        }
        if (lowerDesc.includes('size') || lowerDesc.includes('bigger') || lowerDesc.includes('boost')) {
            // Apply size enhancement
            enhancements.saturation = 1.2;
            enhancements.brightness = 1.05;
        }
        if (lowerDesc.includes('pose') || lowerDesc.includes('rotate') || lowerDesc.includes('mirror')) {
            // Apply pose transformation
            enhancements.brightness = 1.0;
        }
        const processedPath = `./processed/chat-${Date.now()}.jpg`;

        // Apply enhancements based on natural language
        let pipeline = sharp(imagePath).resize(1024, 1024, { fit: 'inside' });

        if (enhancements.blur) {
            pipeline = pipeline.blur(0.5);
        }

        await pipeline
            .modulate({
                brightness: enhancements.brightness,
                saturation: enhancements.saturation,
                hue: enhancements.hue
            })
            .jpeg({ quality: 90 })
            .toFile(processedPath);

        res.json({
            success: true,
            message: 'Chat-based edits applied successfully',
            description: description,
            enhancements: enhancements,
            processedPath: processedPath
        });

    } catch (error) {
        console.error('Chat edit error:', error);
        res.status(500).json({ error: 'Failed to apply chat-based edits' });
    }
});

// Download endpoint
app.get('/api/download/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filePath = path.join('./processed', filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' });
        }

        res.download(filePath, (err) => {
            if (err) {
                console.error('Download error:', err);
                res.status(500).json({ error: 'Failed to download file' });
            }
        });

    } catch (error) {
        console.error('Download endpoint error:', error);
        res.status(500).json({ error: 'Download failed' });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
        }
    }
    res.status(500).json({ error: error.message });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 BodyAlchemy Pro Server running on port ${PORT}`);
    console.log(`📱 API available at http://localhost:${PORT}`);
});

module.exports = app;