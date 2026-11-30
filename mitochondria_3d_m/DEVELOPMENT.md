# Development Guide

## Project Architecture

### File Structure Overview
```
mitochondria_3d_m/
├── index.html           # Entry point - main UI
├── README.md            # Full documentation
├── QUICK_START.md       # Quick start instructions
├── start_server.bat     # Server launcher for Windows
├── DEVELOPMENT.md       # This file
├── css/
│   └── style.css        # All styling
├── js/
│   ├── main.js          # Main application controller
│   ├── mitochondria.js  # 3D scene and rendering
│   ├── data.js          # Component data and descriptions
│   └── imageGenerator.js # Reference image creation
└── images/              # Auto-generated images folder
```

---

## Module Overview

### 1. **data.js** - Data Management
Contains all information about mitochondrial components.

**Key Object:** `MITOCHONDRIA_PARTS`
```javascript
{
  partKey: {
    name: 'Display Name',
    color: 0xHEXCOLOR,
    description: 'Brief description',
    details: ['Detail 1', 'Detail 2'],
    function: 'What it does',
    location: 'Where it is'
  }
}
```

**Functions:**
- `getPartColor(partKey)` - Get RGB color
- `getPartInfo(partKey)` - Get full information
- `getAllParts()` - Get list of all parts

**Extending:** Add new parts to `MITOCHONDRIA_PARTS` following the same structure.

---

### 2. **imageGenerator.js** - Visual Reference Creation
Generates procedural images of mitochondria from different angles.

**Key Class:** `ImageGenerator`

**Methods:**
```javascript
generateMitochondriaImage(angle, zoom)  // Create angled view
generateSliceView(sliceIndex)            // Create cross-section
generateAllAngles()                      // Create 8 different views
```

**Extending Ideas:**
- Add 3D cross-sections
- Include detailed cellular components
- Create comparison views
- Add zoom variations

---

### 3. **mitochondria.js** - 3D Scene Management
Three.js based 3D model creation and interaction.

**Key Class:** `Mitochondria3D`

**Main Methods:**
```javascript
constructor(canvas)          // Initialize scene
buildMitochondrion()        // Create 3D geometry
onCanvasClick(event)        // Handle part selection
animate()                   // Animation loop
```

**Creating New Parts:**
```javascript
// Example: Add endoplasmic reticulum contact
createERContact(parentGroup) {
    const geometry = new THREE.SphereGeometry(20, 16, 16);
    const material = new THREE.MeshPhongMaterial({
        color: 0xNEWCOLOR
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.partKey = 'newPartKey';
    mesh.userData.clickable = true;
    parentGroup.add(mesh);
}
```

**Event System:**
- `partSelected` - Fires when a part is clicked
- `angleUpdated` - Fires on rotation update

---

### 4. **main.js** - Application Controller
Manages UI interactions and event coordination.

**Key Class:** `MitochondriaApp`

**Main Methods:**
```javascript
init()                      // Initialize app
setupEventListeners()       // Register events
displayPartInfo(partKey)    // Show part information
loadReferenceImages()       // Generate and display images
populatePartsList()         // Create legend
```

---

## Customization Examples

### Change a Part's Color
In `js/data.js`:
```javascript
outerMembrane: {
    name: 'Outer Membrane',
    color: 0xFF6B6B,  // Change this hex color
    // ... rest of data
}
```

Update corresponding color in `js/mitochondria.js`:
```javascript
const material = new THREE.MeshPhongMaterial({
    color: 0xFF6B6B  // Match the new color
});
```

### Add a New Mitochondrial Component

1. **Add data** in `js/data.js`:
```javascript
myNewComponent: {
    name: 'Component Name',
    color: 0x123456,
    description: 'Description',
    details: ['Detail 1', 'Detail 2'],
    function: 'What it does',
    location: 'Where it is'
}
```

2. **Create 3D geometry** in `js/mitochondria.js`:
```javascript
createMyComponent(parentGroup) {
    const geometry = new THREE.YOUR_GEOMETRY();
    const material = new THREE.MeshPhongMaterial({
        color: 0x123456
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.partKey = 'myNewComponent';
    mesh.userData.clickable = true;
    parentGroup.add(mesh);
    this.parts.myNewComponent = mesh;
}
```

3. **Call in `buildMitochondrion()`**:
```javascript
this.createMyComponent(group);
```

### Add Interactive Animations

1. **Create animation method** in `mitochondria.js`:
```javascript
animateElectronTransport() {
    // Create electron particles
    // Animate along chain
    // Update on each frame
}
```

2. **Start animation** in `animate()` method:
```javascript
animate() {
    requestAnimationFrame(() => this.animate());
    this.animateElectronTransport();
    // ... rest of animation
}
```

### Add Educational Quiz

Create `js/quiz.js`:
```javascript
class MitochondriaQuiz {
    constructor() {
        this.questions = [
            {
                question: 'What is the main function of the matrix?',
                options: ['ATP storage', 'Krebs cycle reactions', 'Protein storage'],
                correct: 1
            }
        ];
    }
}
```

Add to HTML:
```html
<div class="quiz-container"></div>
<script src="js/quiz.js"></script>
```

---

## Working with Three.js

### Basic Geometry Types Used
- `SphereGeometry` - Round components
- `CylinderGeometry` - ATP synthase stalks
- `LatheGeometry` - Mitochondria bean shape
- `BoxGeometry` - Cristae folds
- `TorusGeometry` - DNA rings

### Material Properties
- `color` - Base color
- `emissive` - Glow color
- `emissiveIntensity` - Glow strength (0-1)
- `shininess` - Surface shine
- `opacity` - Transparency (0-1)

### Common Operations
```javascript
// Position
mesh.position.set(x, y, z);

// Rotation
mesh.rotation.x = radians;

// Scale
mesh.scale.set(1, 1, 1);

// Add to scene
scene.add(mesh);

// Light properties
const light = new THREE.DirectionalLight(color, intensity);
```

---

## Performance Optimization

### Current Optimizations
- Efficient geometry reuse
- Optimized lighting setup
- Proper raycasting for selection
- Smooth animations with requestAnimationFrame

### Further Improvements
1. **LOD (Level of Detail)**
   - Reduce geometry complexity at distance
   - Switch models based on zoom

2. **Frustum Culling**
   - Don't render off-screen objects
   - Built into Three.js

3. **Texture Baking**
   - Pre-compute lighting
   - Use texture maps instead of complex geometry

4. **Canvas Optimization**
   - Use ImageData for faster updates
   - Optimize reference image generation

---

## Testing Your Changes

### Browser DevTools
```
F12 - Open DevTools
Console Tab - Check for errors
Sources Tab - Debug JavaScript
Network Tab - Check resource loading
```

### Common Issues

**Problem:** Part doesn't appear
- Solution: Check if added to scene, check camera view, verify geometry bounds

**Problem:** Slow rendering
- Solution: Reduce polygon count, optimize lighting, check for memory leaks

**Problem:** Events not firing
- Solution: Ensure `userData.clickable = true`, check event listeners

---

## Code Style Guidelines

### Naming Conventions
- Classes: `PascalCase` (e.g., `Mitochondria3D`)
- Functions: `camelCase` (e.g., `buildMitochondrion()`)
- Constants: `UPPER_CASE` (e.g., `MITOCHONDRIA_PARTS`)
- Private: prefix with `_` (e.g., `_internalHelper()`)

### Comments
```javascript
// Single line comment for clarity
/* Multi-line comment
   for complex explanations */

/**
 * JSDoc style for functions
 * @param {type} paramName - Description
 * @returns {type} Description
 */
```

### Code Organization
1. Imports and setup
2. Class/function definition
3. Constructor/initialization
4. Main methods
5. Helper methods
6. Event handlers
7. Exports/initialization

---

## Debugging Tips

1. **Console Logging**
```javascript
console.log('Variable:', variable);
console.table(data); // For objects/arrays
console.time('label'); // For performance
```

2. **Three.js Inspector**
- Install Three.js DevTools extension
- Inspect 3D scene in real-time

3. **Network Tab**
- Check if all files load
- Verify CDN resources

4. **Performance Timeline**
- Shift+Ctrl+P in Chrome
- Record and analyze frame rate

---

## Resources

### Three.js Documentation
- https://threejs.org/docs/
- Examples: https://threejs.org/examples/

### JavaScript Basics
- Canvas API: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- WebGL: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API

### Biology Resources
- Cell Biology Textbooks
- Online microscopy images
- Scientific journals

---

## Contributing

To extend this project:

1. **Fork/Clone** the repository
2. **Create a branch** for your feature
3. **Make changes** following code style
4. **Test thoroughly** in multiple browsers
5. **Document** your changes
6. **Submit** pull request with description

---

## Future Enhancement Ideas

### Level 1: Visual Improvements
- Real electron microscopy images as textures
- Particle effects for electron transport
- Better lighting and shading
- Advanced materials

### Level 2: Interactive Features
- Zoom into specific organelles
- Animation of biological processes
- Comparison tools (healthy vs diseased)
- Virtual microscope simulation

### Level 3: Educational Tools
- Interactive quizzes and assessments
- 3D annotations system
- Lecture mode with narration
- Lab simulation activities

### Level 4: Advanced Features
- VR/AR integration
- Multiplayer exploration
- Data visualization overlays
- Machine learning pathology detection

---

**Happy developing! 🚀**
