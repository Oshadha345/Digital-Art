# AI Color Grading Studio 🎨

## EF528 Digital Art - Assignment 2
### Interactive Exhibition on Color Harmony and Color Grading

An immersive, AI-powered color grading application that combines **Color Theory**, **Emotion Psychology**, and **Artificial Intelligence** to transform images with intelligent, context-aware color adjustments.

---

## 🌟 Project Overview

This exhibition item represents **Zone 6: Historical and AI Grading** - specifically the **AI Auto-Grader** enhanced with comprehensive color theory knowledge, emotion recognition, and context understanding.

### Key Features

- 🤖 **AI-Powered Analysis**: Intelligent color analysis using advanced color theory algorithms
- 🎭 **Emotion-Based Grading**: Select desired emotions (Calm, Energetic, Romantic, Dramatic, Nostalgic, Mysterious)
- 🎬 **Genre-Specific Optimization**: Tailored for Cinematic, Portrait, Landscape, Fashion, Food, and Architecture
- 🌅 **Time-of-Day Simulation**: Golden Hour, Daylight, Twilight, and Night presets
- 🎨 **Color Harmony Integration**: Complementary, Analogous, Triadic, and Monochromatic schemes
- 🔄 **Real-Time Preview**: Interactive before/after comparison slider
- 🎛️ **Fine-Tune Controls**: Adjust Temperature, Saturation, Contrast, Brightness, Highlights, and Shadows
- 💾 **Export Capabilities**: Download your graded masterpiece

---

## 🎯 Color Theory Implementation

### Core Algorithms

1. **Dominant Color Analysis**
   - Samples image pixels to identify primary color palette
   - Uses clustering algorithm for color frequency analysis
   - Returns top 5 most prominent colors

2. **Mood Detection**
   - Analyzes Hue, Saturation, and Lightness (HSL) values
   - Determines emotional characteristics:
     - Bright & Neutral
     - Dark & Muted
     - Vibrant & Energetic
     - Cool & Calm
     - Warm & Inviting
     - Dramatic & Moody

3. **Color Temperature Calculation**
   - Evaluates warm vs cool color distribution
   - Ranges from warm (reds, oranges, yellows) to cool (blues, cyans)
   - Provides adaptive adjustments based on desired outcome

4. **Harmony Application**
   - **Complementary**: Enhances opposite colors on the color wheel
   - **Analogous**: Harmonizes adjacent hues
   - **Triadic**: Balances three equally-spaced colors
   - **Monochromatic**: Creates unity through single-hue variations

---

## 🧠 AI Grading Engine

### Intelligent Decision Making

The AI engine considers multiple factors simultaneously:

```
AI Analysis = f(
    Dominant Colors,
    Current Mood,
    Color Temperature,
    User Emotion Selection,
    Genre Context,
    Time of Day,
    Harmony Preference
)
```

### Grading Parameters

- **Temperature**: Warm/cool color balance (-100 to +100)
- **Saturation**: Color intensity and vibrancy
- **Contrast**: Difference between lights and darks
- **Brightness**: Overall luminosity
- **Highlights**: Brightest areas adjustment
- **Shadows**: Darkest areas adjustment

### Adaptive Adjustments

The AI automatically adapts based on contradictions:
- Warm image + Calm emotion → Cooling adjustment
- Cool image + Energetic emotion → Warming adjustment
- High saturation + Nostalgic mood → Desaturation with warmth

---

## 🎨 Emotion Profiles

### 1. Calm & Peaceful 🌊
- Temperature: Cool (-15)
- Saturation: Reduced (-20)
- Contrast: Softened (-10)
- Colors: Blues, soft greens, pastels

### 2. Energetic & Bold ⚡
- Temperature: Warm (+10)
- Saturation: Enhanced (+30)
- Contrast: Increased (+20)
- Colors: Bright reds, oranges, yellows

### 3. Romantic & Soft 💖
- Temperature: Warm (+20)
- Saturation: Moderate (+10)
- Highlights: Lifted (+20)
- Colors: Soft pinks, warm beiges

### 4. Dramatic & Intense 🎭
- Contrast: Maximum (+40)
- Shadows: Deep (+30)
- Brightness: Reduced (-10)
- Colors: Deep blacks, rich tones

### 5. Nostalgic & Vintage 📷
- Temperature: Very Warm (+25)
- Saturation: Faded (-15)
- Colors: Sepia, warm browns, faded colors

### 6. Mysterious & Dark 🌙
- Temperature: Cool (-20)
- Brightness: Low (-20)
- Shadows: Enhanced (+25)
- Colors: Deep purples, blues, blacks

---

## 🎬 Genre Optimization

| Genre | Key Adjustments | Purpose |
|-------|----------------|---------|
| **Cinematic** | +15 Contrast, +10 Saturation | Film-like depth and richness |
| **Portrait** | +10 Temperature, +10 Highlights | Flattering skin tones |
| **Landscape** | +15 Saturation, +10 Contrast | Vivid natural scenes |
| **Fashion** | +20 Saturation, +15 Contrast | Bold, eye-catching |
| **Food** | +15 Temperature, +25 Saturation | Appetizing appeal |
| **Architecture** | +20 Contrast, -5 Saturation | Clean, structural |

---

## 🚀 Getting Started

### Installation

1. Clone or download the repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

### Usage

#### Step 1: Upload Image
- Click the upload zone or drag & drop an image
- Supports: JPG, PNG, WebP formats

#### Step 2: Define Your Vision
- **Select Emotion**: Choose the mood you want to convey
- **Choose Genre**: Pick the photography context
- **Set Time of Day**: Select lighting scenario
- **Pick Harmony**: Choose color relationship style

#### Step 3: AI Analysis
- Click "Analyze with AI"
- Review the AI's analysis:
  - Dominant colors detected
  - Current mood assessment
  - Suggested adjustments
  - Color theory applied

#### Step 4: Preview & Fine-Tune
- Use the comparison slider to see before/after
- Adjust individual parameters if desired
- Reset to AI suggestion anytime

#### Step 5: Apply & Download
- Confirm the grading
- View your final result
- Download the graded image

---

## 🎯 Technical Implementation

### Architecture

```
┌─────────────────────────────────────┐
│         User Interface              │
│  (HTML5 + Modern CSS + Animations)  │
└─────────────┬───────────────────────┘
              │
┌─────────────▼───────────────────────┐
│      Color Theory Engine            │
│  • RGB ↔ HSL Conversion            │
│  • Dominant Color Analysis          │
│  • Mood Detection                   │
│  • Temperature Calculation          │
└─────────────┬───────────────────────┘
              │
┌─────────────▼───────────────────────┐
│      AI Grading Engine              │
│  • Multi-factor Analysis            │
│  • Adaptive Adjustments             │
│  • Harmony Application              │
│  • Real-time Processing             │
└─────────────┬───────────────────────┘
              │
┌─────────────▼───────────────────────┐
│      Canvas Image Processing        │
│  • Pixel Manipulation               │
│  • Filter Application               │
│  • Export Generation                │
└─────────────────────────────────────┘
```

### Core Technologies

- **HTML5 Canvas API**: Image processing and manipulation
- **CSS3**: Modern UI with gradients, animations, and effects
- **Vanilla JavaScript**: No frameworks - pure performance
- **Color Theory Algorithms**: Custom HSL/RGB conversion and analysis

### Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📊 Color Theory Reference

### Color Wheel Relationships

```
        Yellow (60°)
            │
    Orange  │  Green
      │     │     │
       Red──┼──Cyan (180°)
            │
    Magenta │  Blue
            │
        Purple (300°)
```

### Harmony Types

**Complementary**: Colors opposite on the wheel (180° apart)
- Example: Blue (#0000FF) + Orange (#FF8800)

**Analogous**: Adjacent colors (30° apart)
- Example: Red → Orange → Yellow

**Triadic**: Three colors equally spaced (120° apart)
- Example: Red, Blue, Yellow (Primary colors)

**Monochromatic**: Single hue with varying saturation/lightness
- Example: Light Blue → Medium Blue → Dark Blue

---

## 🎓 Educational Value

### Learning Outcomes

1. **Color Theory Understanding**
   - Practical application of color relationships
   - Visual demonstration of harmony principles
   - Temperature and mood associations

2. **Emotion in Design**
   - How colors influence feelings
   - Context-dependent color perception
   - Cultural color meanings

3. **Digital Image Processing**
   - Pixel-level manipulation
   - Color space conversions
   - Filter and adjustment techniques

4. **AI in Creative Fields**
   - Machine learning for artistic decisions
   - Balancing automation with human creativity
   - Context-aware processing

---

## 🌈 Example Use Cases

### 1. Wedding Photography
- **Emotion**: Romantic & Soft
- **Genre**: Portrait
- **Time**: Golden Hour
- **Harmony**: Analogous (warm tones)
- **Result**: Dreamy, warm, intimate photos

### 2. Horror Movie Poster
- **Emotion**: Mysterious & Dark
- **Genre**: Cinematic
- **Time**: Night
- **Harmony**: Complementary (high contrast)
- **Result**: Eerie, dramatic, tension-filled

### 3. Food Blog Photography
- **Emotion**: Energetic & Bold
- **Genre**: Food
- **Time**: Daylight
- **Harmony**: Triadic (vibrant variety)
- **Result**: Appetizing, colorful, engaging

### 4. Real Estate Listings
- **Emotion**: Calm & Peaceful
- **Genre**: Architecture
- **Time**: Daylight
- **Harmony**: Monochromatic (clean unity)
- **Result**: Spacious, inviting, professional

---

## 🔬 Advanced Features

### Adaptive Intelligence

The AI makes smart decisions based on image analysis and automatically resolves contradictions between current state and desired outcome.

### Real-Time Processing

- Instant preview updates as you adjust sliders
- Smooth comparison slider with no lag
- Efficient pixel processing algorithms

### Color Palette Extraction

- Identifies 5 most dominant colors
- Displays as interactive swatches
- Shows RGB values on hover

---

## 🎨 UI/UX Design Philosophy

### Design Principles

1. **Dark Theme**: Reduces eye strain, focuses attention on colors
2. **Gradient Accents**: Reinforces the color theme throughout
3. **Animated Elements**: Provides visual feedback and delight
4. **Card-Based Layout**: Organizes information logically
5. **Progressive Disclosure**: Reveals complexity gradually

### Color Palette

- Primary: #6C63FF (Vibrant Purple)
- Secondary: #FF6584 (Coral Pink)
- Accent: #4ECDC4 (Turquoise)
- Background: #0A0E27 (Deep Navy)

### Typography

- **Headlines**: Playfair Display (elegant serif)
- **Body**: Inter (clean, modern sans-serif)
- **Hierarchy**: Clear size and weight differentiation

---

## 📈 Future Enhancements

### Potential Features

- Batch processing for multiple images
- Custom preset saving and sharing
- Machine learning model training on user preferences
- Integration with professional photo editing APIs
- Export to various formats (TIFF, RAW, etc.)
- History/undo functionality
- Social media format presets
- Color blindness simulation modes

---

## 🤝 Credits & Acknowledgments

**Course**: EF528 - Digital Art  
**Assignment**: Interactive Exhibition on Color Harmony and Color Grading  
**Theme**: AI, Engineering, Physics and Art in Cinema  
**Year**: 2025

### Inspiration

- Color theory principles from Josef Albers' "Interaction of Color"
- Cinematic grading techniques from professional colorists
- Modern UI/UX trends from leading design systems

---

## 🎉 Conclusion

The **AI Color Grading Studio** demonstrates the powerful intersection of:
- **Art**: Color theory and visual aesthetics
- **Science**: Color perception and psychology
- **Technology**: AI algorithms and image processing
- **Engineering**: Efficient algorithms and real-time processing

Experience the future of color grading where artificial intelligence meets human creativity! 🚀

---

**Made with 💜 for EF528 Digital Art Exhibition**
