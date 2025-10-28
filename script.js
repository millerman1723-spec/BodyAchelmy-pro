class BodyAlchemyApp {
    constructor() {
        this.currentImage = null;
        this.currentUpload = null;
        this.editedImage = null;
        this.uploadHandler = new ImageUploadHandler();
        this.notificationTimeout = null;
        this.init();
    }
    init() {
        this.setupEventListeners();
        this.loadFromLocalStorage();
    }
    setupEventListeners() {
        const sliders = {
            "breastSize": "breastValue",
            "hipWidth": "hipValue",
            "waistSize": "waistValue",
            "thighsSize": "thighsValue",
            "armsSize": "armsSize",
            "endowmentSize": "endowmentValue",
            "bodyScale": "scaleValue",
            "genderTransform": "genderValue",
            "skinSmoothing": "smoothingValue",
            "skinBrightness": "skinBrightnessValue",
            "eyeEnhance": "eyeValue",
            "lipEnhance": "lipValue",
            "wrinkleReduction": "wrinkleValue",
            "blemishRemoval": "blemishValue",
            "rotation": "rotationValue",
            "bodyLean": "leanValue",
            "contrast": "contrastValue"
        };
        for (const [sliderId, valueId] of Object.entries(sliders)) {
            const slider = document.getElementById(sliderId);
            if (slider) {
                slider.addEventListener("input", (e) => {
                    const valueElement = document.getElementById(valueId);
                    if (valueElement) {
                        if (sliderId === "rotation") {
                            valueElement.textContent = e.target.value + "°";
                        } else if (sliderId === "genderTransform") {
                            const value = parseInt(e.target.value);
                            let label = "Balanced";
                            if (value < 40) label = "More Feminine";
                            else if (value > 60) label = "More Masculine";
                            valueElement.textContent = value + " (" + label + ")";
                        } else {
                            valueElement.textContent = e.target.value;
                        }
                    }
                    this.onSliderChange(sliderId, e.target.value);
                });
            }
        }
    }
    onSliderChange(sliderId, value) {
        const label = this.formatLabelFromId(sliderId);
        console.log(label + " adjusted to " + value + "%");
        this.applyEdits();
    }
    formatLabelFromId(id) {
        return id.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase()).trim();
    }
    autoEnhance() {
        this.showNotification("Auto-enhancement applied!", "info");
        setTimeout(() => { this.applyEdits(); }, 1000);
    }
    async applyEdits() {
        if (!this.currentImage || !this.currentUpload) return;
        try {
            const parameters = {
                breastSize: document.querySelector("input#breastSize")?.value || 50,
                hipWidth: document.querySelector("input#hipWidth")?.value || 50,
                waistSize: document.querySelector("input#waistSize")?.value || 50,
                thighsSize: document.querySelector("input#thighsSize")?.value || 50,
                armsSize: document.querySelector("input#armsSize")?.value || 50,
                endowmentSize: document.querySelector("input#endowmentSize")?.value || 50,
                bodyScale: document.querySelector("input#bodyScale")?.value || 50,
                genderTransform: document.querySelector("input#genderTransform")?.value || 50,
                skinSmoothing: document.querySelector("input#skinSmoothing")?.value || 30,
                skinBrightness: document.querySelector("input#skinBrightness")?.value || 50,
                eyeEnhance: document.querySelector("input#eyeEnhance")?.value || 40,
                lipEnhance: document.querySelector("input#lipEnhance")?.value || 40,
                wrinkleReduction: document.querySelector("input#wrinkleReduction")?.value || 30,
                blemishRemoval: document.querySelector("input#blemishRemoval")?.value || 40,
                rotation: document.querySelector("input#rotation")?.value || 0,
                bodyLean: document.querySelector("input#bodyLean")?.value || 50,
                contrast: document.querySelector("input#contrast")?.value || 50
            };
            const result = await this.uploadHandler.applyEnhancement(this.currentUpload.filename, parameters);
            if (result.success) {
                this.editedImage = "/api/download/" + result.processedPath.split("/").pop();
                this.updatePreview();
                this.showNotification("Enhancements applied successfully!", "success");
            } else {
                this.showNotification("Failed to apply enhancements: " + (result.error || "Unknown error"), "error");
            }
        } catch (error) {
            console.error("Enhancement failed:", error);
            this.showNotification("Failed to apply enhancements", "error");
        }
    }
    updatePreview() {
        const originalPreview = document.getElementById("originalImage");
        const enhancedPreview = document.getElementById("processedImage");
        if (originalPreview && this.currentImage) {
            originalPreview.src = this.currentImage;
            originalPreview.classList.remove("hidden");
        }
        if (enhancedPreview && this.editedImage) {
            enhancedPreview.src = this.editedImage;
            enhancedPreview.classList.remove("hidden");
        }
    }
    showNotification(message, type = "info") {
        if (this.notificationTimeout) { clearTimeout(this.notificationTimeout); }
        const container = document.getElementById("notificationContainer") || this.createNotificationContainer();
        const notification = document.createElement("div");
        const bgColor = { "success": "bg-green-600", "error": "bg-red-600", "info": "bg-blue-600", "warning": "bg-yellow-600" }[type] || "bg-blue-600";
        notification.className = bgColor + " p-4 rounded-lg mb-2 text-white shadow-lg";
        notification.textContent = message;
        container.appendChild(notification);
        this.notificationTimeout = setTimeout(() => { notification.remove(); }, 3000);
    }
    createNotificationContainer() {
        const container = document.createElement("div");
        container.id = "notificationContainer";
        container.className = "fixed top-4 right-4 z-50 max-w-sm";
        document.body.appendChild(container);
        return container;
    }
    saveToLocalStorage() {
        if (this.currentUpload) { localStorage.setItem("bodyAlchemyCurrentUpload", JSON.stringify(this.currentUpload)); }
        if (this.currentImage) { localStorage.setItem("bodyAlchemyCurrentImage", this.currentImage); }
    }
    loadFromLocalStorage() {
        const saved = localStorage.getItem("bodyAlchemyCurrentUpload");
        if (saved) { this.currentUpload = JSON.parse(saved); }
        const image = localStorage.getItem("bodyAlchemyCurrentImage");
        if (image) { this.currentImage = image; }
    }
    clearSession() {
        this.currentImage = null;
        this.currentUpload = null;
        this.editedImage = null;
        localStorage.removeItem("bodyAlchemyCurrentUpload");
        localStorage.removeItem("bodyAlchemyCurrentImage");
    }
}

let bodyAlchemyApp = null;

// Wait for ImageUploadHandler to be defined before initializing
function initializeBodyAlchemy() {
    if (typeof ImageUploadHandler === 'undefined') {
        console.log("Waiting for ImageUploadHandler to load...");
        setTimeout(initializeBodyAlchemy, 100);
        return;
    }
    
    // Ensure DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            bodyAlchemyApp = new BodyAlchemyApp();
            console.log("BodyAlchemy Pro initialized successfully");
        });
    } else {
        bodyAlchemyApp = new BodyAlchemyApp();
        console.log("BodyAlchemy Pro initialized successfully");
    }
}

// Start initialization immediately
initializeBodyAlchemy();

window.BodyAlchemyApp = BodyAlchemyApp;