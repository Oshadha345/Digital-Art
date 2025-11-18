// ===================================
// Global State Management
// ===================================
const state = {
    image: null,
    imageData: null,
    originalImageData: null,
    selectedEmotion: null,
    selectedGenre: null,
    selectedTime: null,
    selectedHarmony: null,
    emotionData: null,
    aiGrading: {
        temperature: 0,
        saturation: 0,
        contrast: 0,
        brightness: 0,
        highlights: 0,
        shadows: 0
    },
    currentGrading: {
        temperature: 0,
        saturation: 0,
        contrast: 0,
        brightness: 0,
        highlights: 0,
        shadows: 0
    }
};

// ===================================
// Color Theory Engine
// ===================================
class ColorTheoryEngine {
    // Convert RGB to HSL
    static rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }
        
        return [h * 360, s * 100, l * 100];
    }
    
    // Convert HSL to RGB
    static hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;
        
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }
    
    // Analyze dominant colors in image
    static analyzeDominantColors(imageData, numColors = 5) {
        const pixels = imageData.data;
        const colorMap = {};
        
        // Sample every 10th pixel for performance
        for (let i = 0; i < pixels.length; i += 40) {
            const r = Math.round(pixels[i] / 20) * 20;
            const g = Math.round(pixels[i + 1] / 20) * 20;
            const b = Math.round(pixels[i + 2] / 20) * 20;
            const key = `${r},${g},${b}`;
            
            colorMap[key] = (colorMap[key] || 0) + 1;
        }
        
        // Sort by frequency and get top colors
        const sortedColors = Object.entries(colorMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, numColors)
            .map(([key]) => {
                const [r, g, b] = key.split(',').map(Number);
                return { r, g, b };
            });
        
        return sortedColors;
    }
    
    // Detect current mood based on color analysis
    static detectMood(dominantColors) {
        let totalHue = 0;
        let totalSat = 0;
        let totalLight = 0;
        
        dominantColors.forEach(color => {
            const [h, s, l] = this.rgbToHsl(color.r, color.g, color.b);
            totalHue += h;
            totalSat += s;
            totalLight += l;
        });
        
        const avgHue = totalHue / dominantColors.length;
        const avgSat = totalSat / dominantColors.length;
        const avgLight = totalLight / dominantColors.length;
        
        // Determine mood based on color properties
        if (avgSat < 20 && avgLight > 60) return 'Bright & Neutral';
        if (avgSat < 20 && avgLight < 40) return 'Dark & Muted';
        if (avgSat > 60 && avgLight > 50) return 'Vibrant & Energetic';
        if (avgHue >= 180 && avgHue <= 240) return 'Cool & Calm';
        if ((avgHue >= 0 && avgHue <= 60) || avgHue >= 300) return 'Warm & Inviting';
        if (avgLight < 30) return 'Dramatic & Moody';
        
        return 'Balanced & Natural';
    }
    
    // Calculate color temperature
    static calculateTemperature(dominantColors) {
        let warmth = 0;
        
        dominantColors.forEach(color => {
            const [h] = this.rgbToHsl(color.r, color.g, color.b);
            // Warm colors: 0-60 (reds, oranges, yellows) and 300-360 (magentas)
            if ((h >= 0 && h <= 60) || h >= 300) {
                warmth += 1;
            } else if (h >= 180 && h <= 240) {
                warmth -= 1; // Cool colors: blues
            }
        });
        
        return warmth > 0 ? 'Warm' : warmth < 0 ? 'Cool' : 'Neutral';
    }
}

// ===================================
// AI Grading Engine
// ===================================
class AIGradingEngine {
    static generateGrading(imageData, emotion, genre, timeOfDay, harmony) {
        const dominantColors = ColorTheoryEngine.analyzeDominantColors(imageData);
        const currentMood = ColorTheoryEngine.detectMood(dominantColors);
        const currentTemp = ColorTheoryEngine.calculateTemperature(dominantColors);
        
        let grading = {
            temperature: 0,
            saturation: 0,
            contrast: 0,
            brightness: 0,
            highlights: 0,
            shadows: 0,
            explanation: []
        };
        
        // Emotion-based adjustments
        const emotionAdjustments = {
            'calm': { temperature: -15, saturation: -20, contrast: -10, brightness: 5, highlights: -10, shadows: 10 },
            'energetic': { temperature: 10, saturation: 30, contrast: 20, brightness: 10, highlights: 15, shadows: -10 },
            'romantic': { temperature: 20, saturation: 10, contrast: -5, brightness: 15, highlights: 20, shadows: 5 },
            'dramatic': { temperature: -10, saturation: 15, contrast: 40, brightness: -10, highlights: -20, shadows: 30 },
            'nostalgic': { temperature: 25, saturation: -15, contrast: -10, brightness: 5, highlights: 10, shadows: 5 },
            'mysterious': { temperature: -20, saturation: -10, contrast: 20, brightness: -20, highlights: -15, shadows: 25 }
        };
        
        if (emotion && emotionAdjustments[emotion]) {
            const adj = emotionAdjustments[emotion];
            Object.keys(adj).forEach(key => {
                grading[key] += adj[key];
            });
            grading.explanation.push(`Applied ${emotion} emotion grading`);
        }
        
        // Genre-specific fine-tuning
        const genreAdjustments = {
            'cinematic': { contrast: 15, saturation: 10, shadows: 10 },
            'portrait': { temperature: 10, brightness: 10, highlights: 10 },
            'landscape': { saturation: 15, contrast: 10 },
            'fashion': { saturation: 20, contrast: 15, brightness: 10 },
            'food': { temperature: 15, saturation: 25, brightness: 5 },
            'architecture': { contrast: 20, saturation: -5 }
        };
        
        if (genre && genreAdjustments[genre]) {
            const adj = genreAdjustments[genre];
            Object.keys(adj).forEach(key => {
                grading[key] += adj[key];
            });
            grading.explanation.push(`Optimized for ${genre} photography`);
        }
        
        // Time of day adjustments
        const timeAdjustments = {
            'golden-hour': { temperature: 30, brightness: 10, highlights: 15, saturation: 10 },
            'daylight': { temperature: 0, brightness: 15, contrast: 10 },
            'twilight': { temperature: -10, saturation: 20, shadows: 15, contrast: 15 },
            'night': { temperature: -15, brightness: -15, shadows: 20, contrast: 25 }
        };
        
        if (timeOfDay && timeAdjustments[timeOfDay]) {
            const adj = timeAdjustments[timeOfDay];
            Object.keys(adj).forEach(key => {
                grading[key] += adj[key];
            });
            grading.explanation.push(`Adjusted for ${timeOfDay} lighting`);
        }
        
        // Harmony-based color correction
        if (harmony) {
            switch (harmony) {
                case 'complementary':
                    grading.saturation += 15;
                    grading.contrast += 10;
                    grading.explanation.push('Enhanced complementary color relationships');
                    break;
                case 'analogous':
                    grading.saturation += 10;
                    grading.temperature += 5;
                    grading.explanation.push('Harmonized analogous color scheme');
                    break;
                case 'triadic':
                    grading.saturation += 20;
                    grading.contrast += 5;
                    grading.explanation.push('Balanced triadic color harmony');
                    break;
                case 'monochromatic':
                    grading.saturation -= 20;
                    grading.contrast += 15;
                    grading.explanation.push('Applied monochromatic unity');
                    break;
            }
        }
        
        // Adaptive adjustments based on current image state
        if (currentTemp === 'Warm' && emotion === 'calm') {
            grading.temperature -= 10;
            grading.explanation.push('Cooled warm tones for calming effect');
        } else if (currentTemp === 'Cool' && emotion === 'energetic') {
            grading.temperature += 15;
            grading.explanation.push('Warmed cool tones for energy');
        }
        
        // Clamp values to reasonable ranges
        Object.keys(grading).forEach(key => {
            if (typeof grading[key] === 'number') {
                grading[key] = Math.max(-100, Math.min(100, grading[key]));
            }
        });
        
        return {
            grading,
            dominantColors,
            currentMood,
            currentTemp
        };
    }
    
    // Apply grading to image
    static applyGrading(imageData, grading) {
        const data = imageData.data;
        const { temperature, saturation, contrast, brightness, highlights, shadows } = grading;
        
        // Normalize values to appropriate ranges
        const tempFactor = temperature / 100;
        const satFactor = 1 + (saturation / 100);
        const contrastFactor = 1 + (contrast / 100);
        const brightFactor = brightness * 2.55;
        const highlightFactor = highlights / 100;
        const shadowFactor = shadows / 100;
        
        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i + 1];
            let b = data[i + 2];
            
            // Apply temperature
            if (tempFactor !== 0) {
                r += tempFactor * 30;
                b -= tempFactor * 30;
            }
            
            // Apply brightness
            r += brightFactor;
            g += brightFactor;
            b += brightFactor;
            
            // Apply contrast
            r = ((r / 255 - 0.5) * contrastFactor + 0.5) * 255;
            g = ((g / 255 - 0.5) * contrastFactor + 0.5) * 255;
            b = ((b / 255 - 0.5) * contrastFactor + 0.5) * 255;
            
            // Apply saturation
            const gray = 0.2989 * r + 0.5870 * g + 0.1140 * b;
            r = gray + (r - gray) * satFactor;
            g = gray + (g - gray) * satFactor;
            b = gray + (b - gray) * satFactor;
            
            // Apply highlights and shadows
            const luminance = (r + g + b) / 3;
            if (luminance > 128) {
                // Highlights
                const highlightAdjust = highlightFactor * (luminance - 128) / 127;
                r += highlightAdjust * 50;
                g += highlightAdjust * 50;
                b += highlightAdjust * 50;
            } else {
                // Shadows
                const shadowAdjust = shadowFactor * (128 - luminance) / 128;
                r += shadowAdjust * 50;
                g += shadowAdjust * 50;
                b += shadowAdjust * 50;
            }
            
            // Clamp values
            data[i] = Math.max(0, Math.min(255, r));
            data[i + 1] = Math.max(0, Math.min(255, g));
            data[i + 2] = Math.max(0, Math.min(255, b));
        }
        
        return imageData;
    }
}

// ===================================
// DOM Elements
// ===================================
const elements = {
    uploadZone: document.getElementById('uploadZone'),
    imageInput: document.getElementById('imageInput'),
    uploadSection: document.getElementById('uploadSection'),
    contextSection: document.getElementById('contextSection'),
    previewSection: document.getElementById('previewSection'),
    resultSection: document.getElementById('resultSection'),
    analyzeBtn: document.getElementById('analyzeBtn'),
    applyBtn: document.getElementById('applyBtn'),
    backBtn: document.getElementById('backBtn'),
    resetBtn: document.getElementById('resetBtn'),
    newImageBtn: document.getElementById('newImageBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    originalImage: document.getElementById('originalImage'),
    gradedCanvas: document.getElementById('gradedCanvas'),
    finalCanvas: document.getElementById('finalCanvas'),
    comparisonSlider: document.getElementById('comparisonSlider'),
    sliderHandle: document.getElementById('sliderHandle')
};

// ===================================
// Event Listeners Setup
// ===================================
function initEventListeners() {
    // Upload zone
    elements.uploadZone.addEventListener('click', () => elements.imageInput.click());
    elements.imageInput.addEventListener('change', handleImageUpload);
    
    // Drag and drop
    elements.uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.add('drag-over');
    });
    
    elements.uploadZone.addEventListener('dragleave', () => {
        elements.uploadZone.classList.remove('drag-over');
    });
    
    elements.uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            loadImage(file);
        }
    });
    
    // Emotion buttons
    document.querySelectorAll('.emotion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.emotion-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.selectedEmotion = btn.dataset.emotion;
            state.emotionData = JSON.parse(btn.dataset.colors);
        });
    });
    
    // Genre buttons
    document.querySelectorAll('.genre-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.selectedGenre = btn.dataset.genre;
        });
    });
    
    // Time buttons
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.selectedTime = btn.dataset.time;
        });
    });
    
    // Harmony buttons
    document.querySelectorAll('.harmony-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.harmony-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.selectedHarmony = btn.dataset.harmony;
        });
    });
    
    // Action buttons
    elements.analyzeBtn.addEventListener('click', handleAnalyze);
    elements.applyBtn.addEventListener('click', handleApplyGrading);
    elements.backBtn.addEventListener('click', () => showSection('context'));
    elements.resetBtn.addEventListener('click', resetToAISuggestion);
    elements.newImageBtn.addEventListener('click', startOver);
    elements.downloadBtn.addEventListener('click', downloadResult);
    
    // Sliders
    setupSlider('tempSlider', 'tempValue', 'temperature');
    setupSlider('satSlider', 'satValue', 'saturation');
    setupSlider('contrastSlider', 'contrastValue', 'contrast');
    setupSlider('brightnessSlider', 'brightnessValue', 'brightness');
    setupSlider('highlightsSlider', 'highlightsValue', 'highlights');
    setupSlider('shadowsSlider', 'shadowsValue', 'shadows');
    
    // Comparison slider
    setupComparisonSlider();
}

// ===================================
// Image Handling
// ===================================
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        loadImage(file);
    }
}

function loadImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.image = img;
            console.log('Image loaded successfully:', img.width, 'x', img.height);
            showSection('context');
        };
        img.onerror = () => {
            console.error('Failed to load image');
            alert('Failed to load image. Please try a different file.');
        };
        img.src = e.target.result;
    };
    reader.onerror = () => {
        console.error('Failed to read file');
        alert('Failed to read file. Please try again.');
    };
    reader.readAsDataURL(file);
}

// ===================================
// Analysis & Grading
// ===================================
async function handleAnalyze() {
    if (!state.image) {
        console.error('No image loaded');
        alert('Please upload an image first.');
        return;
    }
    
    // Validate selections (optional but recommended)
    if (!state.selectedEmotion && !state.selectedGenre && !state.selectedTime && !state.selectedHarmony) {
        const proceed = confirm('You haven\'t made any selections. Proceed with default analysis?');
        if (!proceed) return;
    }
    
    try {
        console.log('Starting analysis with:', {
            emotion: state.selectedEmotion,
            genre: state.selectedGenre,
            time: state.selectedTime,
            harmony: state.selectedHarmony
        });
        
        // Show loading
        elements.loadingOverlay.classList.add('active');
        
        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Create canvas and get image data
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = state.image.width;
        canvas.height = state.image.height;
        ctx.drawImage(state.image, 0, 0);
        state.imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        state.originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        console.log('Image data extracted', canvas.width, 'x', canvas.height);
        
        // Generate AI grading
        const analysis = AIGradingEngine.generateGrading(
            state.imageData,
            state.selectedEmotion,
            state.selectedGenre,
            state.selectedTime,
            state.selectedHarmony
        );
        
        console.log('AI analysis complete', analysis);
        
        state.aiGrading = analysis.grading;
        state.currentGrading = { ...state.aiGrading };
        
        // Display analysis
        displayAnalysis(analysis);
        
        // Setup preview
        setupPreview();
        
        // Hide loading and show preview
        elements.loadingOverlay.classList.remove('active');
        showSection('preview');
        
        console.log('Analysis complete, showing preview');
    } catch (error) {
        console.error('Error during analysis:', error);
        elements.loadingOverlay.classList.remove('active');
        alert('An error occurred during analysis. Please try again with a different image.');
    }
}

function displayAnalysis(analysis) {
    // Display dominant colors
    const colorSwatches = document.getElementById('dominantColors');
    colorSwatches.innerHTML = '';
    analysis.dominantColors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.background = `rgb(${color.r}, ${color.g}, ${color.b})`;
        swatch.title = `RGB(${color.r}, ${color.g}, ${color.b})`;
        colorSwatches.appendChild(swatch);
    });
    
    // Display current mood
    document.getElementById('currentMood').textContent = analysis.currentMood;
    
    // Display adjustments
    const adjustmentsList = document.getElementById('adjustmentsList');
    adjustmentsList.innerHTML = '';
    
    // Display explanation if exists
    if (analysis.grading.explanation) {
        analysis.grading.explanation.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'adjustment-item';
            item.innerHTML = `<span class="adjustment-name">${exp}</span>`;
            adjustmentsList.appendChild(item);
        });
    }
    
    // Display numeric adjustments
    Object.entries(analysis.grading).forEach(([key, value]) => {
        if (key !== 'explanation' && typeof value === 'number' && value !== 0) {
            const item = document.createElement('div');
            item.className = 'adjustment-item';
            const sign = value > 0 ? '+' : '';
            item.innerHTML = `
                <span class="adjustment-name">${key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span class="adjustment-value">${sign}${value.toFixed(0)}</span>
            `;
            adjustmentsList.appendChild(item);
        }
    });
    
    // Display color theory
    const theoryText = `${analysis.currentTemp} tones with ${state.selectedHarmony || 'natural'} harmony`;
    document.getElementById('theoryApplied').textContent = theoryText;
}

function setupPreview() {
    try {
        console.log('Setting up preview...');
        
        // Set original image
        elements.originalImage.src = state.image.src;
        
        // Setup graded canvas
        const ctx = elements.gradedCanvas.getContext('2d');
        elements.gradedCanvas.width = state.image.width;
        elements.gradedCanvas.height = state.image.height;
        
        console.log('Canvas setup complete');
        
        // Apply initial grading
        updateGradedPreview();
        
        // Update sliders to show AI values
        updateSliderValues();
        
        console.log('Preview setup complete');
    } catch (error) {
        console.error('Error in setupPreview:', error);
        throw error;
    }
}

function updateGradedPreview() {
    try {
        const ctx = elements.gradedCanvas.getContext('2d');
        
        // Create a copy of original image data
        const canvas = document.createElement('canvas');
        const tempCtx = canvas.getContext('2d');
        canvas.width = state.image.width;
        canvas.height = state.image.height;
        tempCtx.drawImage(state.image, 0, 0);
        const imageData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);
        
        // Apply grading
        const gradedData = AIGradingEngine.applyGrading(imageData, state.currentGrading);
        
        // Draw to canvas
        ctx.putImageData(gradedData, 0, 0);
        
        console.log('Graded preview updated');
    } catch (error) {
        console.error('Error updating graded preview:', error);
        throw error;
    }
}

function updateSliderValues() {
    Object.entries(state.currentGrading).forEach(([key, value]) => {
        const slider = document.getElementById(`${key}Slider`);
        const valueDisplay = document.getElementById(`${key}Value`);
        if (slider && valueDisplay) {
            slider.value = value;
            valueDisplay.textContent = value > 0 ? `+${value.toFixed(0)}` : value.toFixed(0);
        }
    });
}

function setupSlider(sliderId, valueId, property) {
    const slider = document.getElementById(sliderId);
    const valueDisplay = document.getElementById(valueId);
    
    slider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        state.currentGrading[property] = value;
        valueDisplay.textContent = value > 0 ? `+${value}` : value;
        updateGradedPreview();
    });
}

function resetToAISuggestion() {
    state.currentGrading = { ...state.aiGrading };
    updateSliderValues();
    updateGradedPreview();
}

// ===================================
// Comparison Slider
// ===================================
function setupComparisonSlider() {
    const slider = elements.comparisonSlider;
    const handle = elements.sliderHandle;
    const gradedContainer = slider.querySelector('.graded-container');
    
    let isDragging = false;
    
    const updateSlider = (x) => {
        const rect = slider.getBoundingClientRect();
        const position = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
        const percentage = position * 100;
        
        handle.style.left = `${percentage}%`;
        gradedContainer.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
    };
    
    handle.addEventListener('mousedown', () => isDragging = true);
    
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            updateSlider(e.clientX);
        }
    });
    
    document.addEventListener('mouseup', () => isDragging = false);
    
    slider.addEventListener('click', (e) => {
        if (e.target !== handle && !handle.contains(e.target)) {
            updateSlider(e.clientX);
        }
    });
    
    // Touch support
    handle.addEventListener('touchstart', () => isDragging = true);
    
    document.addEventListener('touchmove', (e) => {
        if (isDragging) {
            updateSlider(e.touches[0].clientX);
        }
    });
    
    document.addEventListener('touchend', () => isDragging = false);
}

// ===================================
// Final Actions
// ===================================
function handleApplyGrading() {
    // Setup final canvas
    const ctx = elements.finalCanvas.getContext('2d');
    elements.finalCanvas.width = state.image.width;
    elements.finalCanvas.height = state.image.height;
    
    // Draw final result
    const canvas = document.createElement('canvas');
    const tempCtx = canvas.getContext('2d');
    canvas.width = state.image.width;
    canvas.height = state.image.height;
    tempCtx.drawImage(state.image, 0, 0);
    const imageData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);
    
    const gradedData = AIGradingEngine.applyGrading(imageData, state.currentGrading);
    ctx.putImageData(gradedData, 0, 0);
    
    // Display final stats
    document.getElementById('finalHarmony').textContent = 
        (state.selectedHarmony || 'Natural').charAt(0).toUpperCase() + 
        (state.selectedHarmony || 'Natural').slice(1);
    
    document.getElementById('finalEmotion').textContent = 
        (state.selectedEmotion || 'Neutral').charAt(0).toUpperCase() + 
        (state.selectedEmotion || 'Neutral').slice(1);
    
    const tempChange = state.currentGrading.temperature;
    const tempLabel = tempChange > 10 ? 'Warm' : tempChange < -10 ? 'Cool' : 'Neutral';
    document.getElementById('finalTemp').textContent = tempLabel;
    
    showSection('result');
}

function downloadResult() {
    try {
        console.log('Starting download...');
        console.log('Canvas dimensions:', elements.finalCanvas.width, 'x', elements.finalCanvas.height);
        
        // Calculate optimal size - max 2000px on longest side
        const maxSize = 2000;
        let targetWidth = elements.finalCanvas.width;
        let targetHeight = elements.finalCanvas.height;
        
        if (targetWidth > maxSize || targetHeight > maxSize) {
            const ratio = Math.min(maxSize / targetWidth, maxSize / targetHeight);
            targetWidth = Math.round(targetWidth * ratio);
            targetHeight = Math.round(targetHeight * ratio);
            console.log('Resizing for download:', targetWidth, 'x', targetHeight);
        }
        
        // Create optimized canvas
        const downloadCanvas = document.createElement('canvas');
        downloadCanvas.width = targetWidth;
        downloadCanvas.height = targetHeight;
        const downloadCtx = downloadCanvas.getContext('2d', { alpha: false });
        
        // Fill with white background (reduces file size)
        downloadCtx.fillStyle = '#000000';
        downloadCtx.fillRect(0, 0, targetWidth, targetHeight);
        
        // Draw scaled image
        downloadCtx.drawImage(elements.finalCanvas, 0, 0, targetWidth, targetHeight);
        
        // Use JPEG for much better compression (PNG is huge for photos)
        downloadCanvas.toBlob((blob) => {
            if (!blob) {
                console.error('Failed to create blob');
                alert('Failed to create image. Please try again.');
                return;
            }
            
            const sizeMB = (blob.size / 1024 / 1024).toFixed(2);
            console.log('Compressed image created, size:', sizeMB, 'MB');
            
            // Create object URL from blob
            const url = URL.createObjectURL(blob);
            
            // Create download link
            const link = document.createElement('a');
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
            const filename = `ai-graded-${timestamp}.jpg`;
            
            link.download = filename;
            link.href = url;
            
            // Add to document, click, and cleanup
            document.body.appendChild(link);
            
            console.log('Triggering download for:', filename, '(' + sizeMB + 'MB)');
            link.click();
            
            // Cleanup after a short delay
            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                console.log('Download completed successfully');
            }, 100);
            
        }, 'image/jpeg', 0.92); // JPEG with 92% quality - great balance
        
    } catch (error) {
        console.error('Download error:', error);
        alert('Download failed: ' + error.message);
    }
}

// Alternative download method using data URL
function downloadResultAlternative() {
    try {
        console.log('Using alternative download method (data URL)');
        
        const dataURL = elements.finalCanvas.toDataURL('image/png', 0.95);
        console.log('Data URL length:', dataURL.length);
        
        // Check if data URL is too large (Chrome has limits)
        if (dataURL.length > 2000000) {
            console.warn('Image data is very large, trying JPEG instead');
            const jpegURL = elements.finalCanvas.toDataURL('image/jpeg', 0.9);
            downloadWithDataURL(jpegURL, 'jpg');
        } else {
            downloadWithDataURL(dataURL, 'png');
        }
        
    } catch (error) {
        console.error('Alternative download failed:', error);
        // Show manual download option
        showManualDownloadOption();
    }
}

function downloadWithDataURL(dataURL, extension) {
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `ai-graded-${timestamp}.${extension}`;
    link.href = dataURL;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('Download completed using data URL');
}

function showManualDownloadOption() {
    alert('Automatic download failed. Opening image in new tab...\n\nTo save: Right-click the image → "Save Image As..."');
    
    try {
        // Open in new window
        const dataURL = elements.finalCanvas.toDataURL('image/png');
        const newWindow = window.open();
        newWindow.document.write(`
            <html>
                <head>
                    <title>AI Graded Image - Right-click to Save</title>
                    <style>
                        body { 
                            margin: 0; 
                            display: flex; 
                            justify-content: center; 
                            align-items: center; 
                            min-height: 100vh; 
                            background: #1a1a1a;
                            font-family: Arial, sans-serif;
                            color: white;
                        }
                        .container {
                            text-align: center;
                            padding: 20px;
                        }
                        img { 
                            max-width: 90vw; 
                            max-height: 80vh; 
                            box-shadow: 0 10px 50px rgba(0,0,0,0.5);
                            border-radius: 8px;
                        }
                        .instruction {
                            margin-top: 20px;
                            padding: 15px;
                            background: #2a2a2a;
                            border-radius: 8px;
                            border-left: 4px solid #4CAF50;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <img src="${dataURL}" alt="AI Graded Image">
                        <div class="instruction">
                            <h2>✅ To Save This Image:</h2>
                            <p>Right-click on the image above → Select "Save Image As..."</p>
                        </div>
                    </div>
                </body>
            </html>
        `);
    } catch (err) {
        console.error('Could not open new window:', err);
        alert('Please enable pop-ups for this site to download the image.');
    }
}

function startOver() {
    // Reset state
    state.image = null;
    state.imageData = null;
    state.selectedEmotion = null;
    state.selectedGenre = null;
    state.selectedTime = null;
    state.selectedHarmony = null;
    
    // Clear selections
    document.querySelectorAll('.emotion-btn, .genre-btn, .time-btn, .harmony-btn')
        .forEach(btn => btn.classList.remove('selected'));
    
    // Reset input
    elements.imageInput.value = '';
    
    showSection('upload');
}

// ===================================
// Section Management
// ===================================
function showSection(section) {
    elements.uploadSection.style.display = section === 'upload' ? 'block' : 'none';
    elements.contextSection.style.display = section === 'context' ? 'block' : 'none';
    elements.previewSection.style.display = section === 'preview' ? 'block' : 'none';
    elements.resultSection.style.display = section === 'result' ? 'block' : 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================
// Initialize Application
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    console.log('AI Color Grading Studio initialized');
});
