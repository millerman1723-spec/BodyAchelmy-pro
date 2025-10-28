// Image processing utilities
const sharp = require('sharp');
const path = require('path');

class ImageProcessor {
    static async resizeImage(inputPath, outputPath, width = 1024, height = 1024) {
        try {
            await sharp(inputPath)
                .resize(width, height, { 
                    fit: 'inside',
                    withoutEnlargement: true 
                })
                .jpeg({ quality: 90 })
                .toFile(outputPath);
            
            return outputPath;
        } catch (error) {
            throw new Error(`Resize failed: ${error.message}`);
        }
    }

    static async applyEnhancement(inputPath, outputPath, parameters) {
        try {
            let image = sharp(inputPath);
            
            // Apply enhancement parameters
            if (parameters.breastSize !== undefined) {
                // Simulate breast size enhancement
                const scale = 1 + (parameters.breastSize - 50) / 200; // -25% to +25%
                image = image.resize(Math.round(1024 * scale), 1024, { 
                    fit: 'cover',
                    position: 'center'
                });
            }
            
            if (parameters.hipWidth !== undefined) {
                // Simulate hip width adjustment
                const hipScale = 1 + (parameters.hipWidth - 50) / 200;
                image = image.resize(1024, Math.round(1024 * hipScale), { 
                    fit: 'cover',
                    position: 'center'
                });
            }
            
            if (parameters.muscleMass !== undefined) {
                // Simulate muscle enhancement
                const muscleScale = 1 + (parameters.muscleMass - 50) / 200;
                image = image.resize(Math.round(1024 * muscleScale), 1024, { 
                    fit: 'cover',
                    position: 'center'
                });
            }
            
            await image.jpeg({ quality: 90 }).toFile(outputPath);
            return outputPath;
        } catch (error) {
            throw new Error(`Enhancement failed: ${error.message}`);
        }
    }

    static async applyGenderTransformation(inputPath, outputPath, transformation) {
        try {
            let image = sharp(inputPath);
            
            // Apply gender-specific transformations
            switch (transformation) {
                case 'masculine':
                    image = image.modulate({
                        brightness: 0.95,
                        saturation: 1.1
                });
                    break;
                case 'feminine':
                    image = image.modulate({
                        brightness: 1.05,
                        saturation: 1.15
                });
                    break;
                case 'androgynous':
                    image = image.modulate({
                        brightness: 1.0,
                        saturation: 1.05
                });
                    break;
                default:
                    break;
            }
            
            await image.resize(1024, 1024, { fit: 'inside' })
                .jpeg({ quality: 90 })
                .toFile(outputPath);
            
            return outputPath;
        } catch (error) {
            throw new Error(`Gender transformation failed: ${error.message}`);
        }
    }

    static async applyBeautify(inputPath, outputPath, parameters) {
        try {
            let image = sharp(inputPath);
            
            // Apply skin smoothing (simulated)
            if (parameters.skinSmoothing > 30) {
                image = image.modulate({
                    brightness: 1.05 + (parameters.skinSmoothing - 30) / 200;
                });
            }
            
            if (parameters.contrast !== 50) {
                const contrastAdjust = 1 + (parameters.contrast - 50) / 100;
                image = image.modulate({ contrast: contrastAdjust });
            }
            
            await image.jpeg({ quality: 95 }).toFile(outputPath);
            return outputPath;
        } catch (error) {
            throw new Error(`Beautify failed: ${error.message}`);
        }
    }

    static async applyFilter(inputPath, outputPath, filterName) {
        try {
            let image = sharp(inputPath);
            
            switch (filterName) {
                case 'Glamour Filter':
                    image = image.modulate({
                        brightness: 1.1,
                        saturation: 1.2,
                        hue: 10
                });
                    break;
                case 'Natural Enhancement':
                    image = image.modulate({
                        brightness: 1.05,
                        saturation: 1.1
                });
                    break;
                case 'Dramatic Lighting':
                    image = image.modulate({
                        brightness: 1.15,
                        saturation: 1.05
                });
                    break;
                case 'Vintage Style':
                    image = image.modulate({
                        brightness: 0.9,
                        saturation: 0.8
                });
                    break;
                default:
                    break;
            }
            
            await image.jpeg({ quality: 90 }).toFile(outputPath);
            return outputPath;
        } catch (error) {
            throw new Error(`Filter application failed: ${error.message}`);
        }
    }

    static async generateThumbnail(inputPath, outputPath, size = 200) {
        try {
            await sharp(inputPath)
                .resize(size, size, { fit: 'cover' })
                .jpeg({ quality: 80 })
                .toFile(outputPath);
            
            return outputPath;
        } catch (error) {
            throw new Error(`Thumbnail generation failed: ${error.message}`);
        }
    }

    static getImageMetadata(inputPath) {
        return sharp(inputPath).metadata();
    }
}

module.exports = ImageProcessor;