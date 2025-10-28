// Upload handling utilities
class ImageUploadHandler {
    constructor() {
        this.uploadedImages = [];
        this.currentSession = null;
        this.currentFile = null;  // Store current image file
        this.currentImageId = null;
    }

    async uploadImage(file) {
        this.currentFile = file;  // Store file for later enhancements
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            
            if (result.success) {
                this.currentImageId = result.filename;
                this.uploadedImages.push(result);
                this.saveToLocalStorage();
                return result;
            } else {
                throw new Error(result.error || 'Upload failed');
            }
        } catch (error) {
            console.error('Upload error:', error);
            throw error;
        }
    }

    async applyEnhancement(imageId, parameters) {
        try {
            // If we have a current file, use it; otherwise create FormData from parameters
            if (!this.currentFile) {
                throw new Error('No image file available. Please upload an image first.');
            }

            const formData = new FormData();
            formData.append('image', this.currentFile);
            
            // Append all parameters to FormData
            Object.entries(parameters).forEach(([key, value]) => {
                formData.append(key, value);
            });

            const response = await fetch('/api/enhance', {
                method: 'POST',
                body: formData  // Send FormData, not JSON
            });

            return await response.json();
        } catch (error) {
            console.error('Enhancement error:', error);
            throw error;
        }
    }

    async applyGenderTransformation(imageId, transformation) {
        try {
            if (!this.currentFile) {
                throw new Error('No image file available.');
            }

            const formData = new FormData();
            formData.append('image', this.currentFile);
            formData.append('transformation', transformation);

            const response = await fetch('/api/gender-transform', {
                method: 'POST',
                body: formData
            });

            return await response.json();
        } catch (error) {
            console.error('Gender transformation error:', error);
            throw error;
        }
    }

    async applyBeautify(imageId, parameters) {
        try {
            if (!this.currentFile) {
                throw new Error('No image file available.');
            }

            const formData = new FormData();
            formData.append('image', this.currentFile);
            
            Object.entries(parameters).forEach(([key, value]) => {
                formData.append(key, value);
            });

            const response = await fetch('/api/beautify', {
                method: 'POST',
                body: formData
            });

            return await response.json();
        } catch (error) {
            console.error('Beautify error:', error);
            throw error;
        }
    }

    async applyPoseAdjustment(imageId, poseType) {
        try {
            if (!this.currentFile) {
                throw new Error('No image file available.');
            }

            const formData = new FormData();
            formData.append('image', this.currentFile);
            formData.append('poseType', poseType);

            const response = await fetch('/api/pose-adjust', {
                method: 'POST',
                body: formData
            });

            return await response.json();
        } catch (error) {
            console.error('Pose adjustment error:', error);
            throw error;
        }
    }

    async applyChatEdit(imageId, description) {
        try {
            if (!this.currentFile) {
                throw new Error('No image file available.');
            }

            const formData = new FormData();
            formData.append('image', this.currentFile);
            formData.append('description', description);

            const response = await fetch('/api/chat-edit', {
                method: 'POST',
                body: formData
            });

            return await response.json();
        } catch (error) {
            console.error('Chat edit error:', error);
            throw error;
        }
    }

    async downloadProcessedImage(filename) {
        try {
            const response = await fetch(`/api/download/${filename}`);
            
            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            } else {
                throw new Error('Download failed');
            }
        } catch (error) {
            console.error('Download error:', error);
            throw error;
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('bodyAlchemyUploads', JSON.stringify(this.uploadedImages));
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('bodyAlchemyUploads');
        if (saved) {
            this.uploadedImages = JSON.parse(saved);
        }
    }

    clearSession() {
        this.uploadedImages = [];
        this.currentSession = null;
        this.currentFile = null;
        this.currentImageId = null;
        localStorage.removeItem('bodyAlchemyUploads');
    }
}

// Export for use in other files
window.ImageUploadHandler = ImageUploadHandler;