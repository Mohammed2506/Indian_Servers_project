# 3D Mitochondria Visualization

An interactive 3D visualization of mitochondrial structure with detailed component information and reference images from multiple angles.

## Features

✨ **Interactive 3D Model**
- Fully rotatable 3D mitochondria model with realistic structure
- Auto-rotate feature for continuous visualization
- Smooth camera controls and animations
- Multiple view angles

🔬 **Detailed Component Information**
- 8 major mitochondrial parts with comprehensive descriptions
- Detailed function and location information for each component
- Key characteristics and biological roles

📸 **Reference Images**
- Generated reference images from different angles (0°, 45°, 90°, 135°)
- Cross-sectional view for better understanding
- High-quality procedural rendering

🎯 **Interactive Selection**
- Click on 3D model components to view detailed information
- Parts legend for quick reference
- Hover effects and visual feedback
- Summary panel with dynamic content

## Mitochondrial Components Included

1. **Outer Membrane** - Protective outer layer
2. **Inner Membrane** - Contains electron transport chain
3. **Cristae** - Folded inner membrane structures
4. **Matrix** - Central compartment with Krebs cycle enzymes
5. **Intermembrane Space** - Space between membranes
6. **Mitochondrial DNA** - Circular DNA molecule
7. **70S Ribosomes** - Protein synthesis machinery
8. **ATP Synthase** - ATP production complex

## How to Use

### Running the Application

1. **Option 1: Local Server (Recommended)**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Python 2
   python -m SimpleHTTPServer 8000
   
   # Or using Node.js http-server
   npx http-server
   ```

2. **Option 2: Direct File Opening**
   - Open `index.html` directly in a modern web browser
   - Note: Some features may be limited due to browser security

### Interaction Guide

**3D Model Controls:**
- **Click on parts**: View detailed information in the summary panel
- **Hover**: See which parts are interactive (cursor changes to pointer)
- **Auto Rotate button**: Toggle automatic rotation
- **Reset View button**: Return to default viewing angle
- **Rotation indicator**: Shows current view angle in degrees

**Reference Images:**
- Click on images in the gallery to learn about specific views
- Cross-section view shows internal structure

**Parts Legend:**
- Click on any part in the legend to highlight it
- Color-coded for easy identification
- Hover for interactive feedback

## Project Structure

```
mitochondria_3d_m/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # Styling and layout
├── js/
│   ├── main.js             # Application controller
│   ├── mitochondria.js     # 3D model and rendering
│   ├── data.js             # Component data and information
│   └── imageGenerator.js   # Reference image generator
├── images/                 # Generated reference images
└── README.md              # This file
```

## Technical Details

### Technologies Used
- **Three.js** - 3D graphics rendering
- **HTML5 Canvas** - Image generation for references
- **Vanilla JavaScript** - Application logic
- **CSS3** - Responsive styling

### Browser Compatibility
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (with touch support)

### Performance
- Optimized for smooth 60 FPS rendering
- Efficient raycasting for part selection
- Minimal memory footprint
- Responsive design for all screen sizes

## Learning Outcomes

By exploring this visualization, you'll understand:
- Mitochondrial structure and organization
- Functions of each mitochondrial component
- Energy production processes (ATP synthesis)
- Role of electron transport chain
- Importance of membrane folding (cristae)

## Future Enhancements

Potential additions:
- Electron transport chain animation
- ATP synthesis simulation
- Protein expression visualization
- Mutation effects demonstration
- Zoom and pan controls
- VR/AR support
- Educational quizzes

## Educational Resources

For more information about mitochondria:
- Study the structure from multiple angles
- Click on each part to understand its role
- Review reference images for different perspectives
- Correlate 3D view with biological functions

## Credits

Created as an educational visualization tool for understanding mitochondrial biology.

## License

Open source for educational purposes.

---

**Enjoy exploring the powerhouse of the cell!** 🔬⚡
