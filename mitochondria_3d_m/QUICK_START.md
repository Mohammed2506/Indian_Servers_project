# Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Open the Server Launcher
Double-click `start_server.bat` to start the local web server.

You should see:
```
Server is running at: http://localhost:8000
```

### Step 2: Open Your Browser
Click on the link or manually visit:
```
http://localhost:8000
```

### Step 3: Explore the Visualization
- Click on different parts of the 3D mitochondria
- Read the detailed information in the summary panel
- Browse reference images from different angles

---

## Control Guide

### 3D Model Navigation
| Action | Result |
|--------|--------|
| **Click on parts** | Display detailed information |
| **Hover over parts** | Cursor changes to pointer (interactive) |
| **Auto Rotate button** | Toggle automatic rotation on/off |
| **Reset View button** | Return to starting perspective |

### Reference Images
- Click any image to learn about that specific view
- Includes multiple angles and cross-section view

### Parts Legend
- Color-coded list of all mitochondrial components
- Click any part to highlight it
- Same color coding as in 3D model

---

## What You'll Learn

### About Mitochondrial Structure
1. **Outer Membrane** - First line of boundary
2. **Inner Membrane** - Where energy is produced
3. **Cristae** - Folds that increase surface area
4. **Matrix** - Central compartment with enzymes
5. **Intermembrane Space** - Important for energy production
6. **DNA** - Genetic material
7. **Ribosomes** - Protein makers
8. **ATP Synthase** - Energy factory

### About ATP Production
- Electrons flow through transport chain
- Proton gradient powers ATP synthesis
- Cristae increase efficiency

---

## Troubleshooting

### "Page not found" error
- Make sure `start_server.bat` is running
- Check that you're visiting `http://localhost:8000` (not `https://`)
- Try a different port by modifying `start_server.bat`

### 3D model not loading
- Ensure JavaScript is enabled in your browser
- Try a different browser (Chrome/Firefox recommended)
- Check browser console for errors (F12)

### Images not showing
- Wait a few seconds for generation to complete
- Refresh the page (Ctrl+R)
- Check browser console for errors

### Performance issues
- Close other programs to free up RAM
- Try a simpler browser window
- Disable auto-rotate if needed

---

## Browser Requirements

**Recommended:**
- Chrome 90+
- Firefox 88+
- Edge 90+

**Minimum:**
- Any browser with WebGL support
- JavaScript enabled
- Modern CSS3 support

---

## Tips for Best Experience

1. **Use a modern browser** - Better performance and features
2. **Full screen mode** - Press F11 for immersive view
3. **Zoom in/out** - Use Ctrl+Scroll to adjust view
4. **Read all sections** - Each part has detailed information
5. **Compare angles** - View same part from different perspectives
6. **Reference images** - They help understand 3D structure

---

## Advanced Usage

### Customizing Views
- Edit `js/data.js` to modify part information
- Update colors in `MITOCHONDRIA_PARTS` object
- Add new parts by following existing structure

### Extending the Project
1. Add new visualization features
2. Include animation sequences
3. Add educational quizzes
4. Create comparison tools
5. Build lecture materials

### For Developers
- Check `README.md` for technical details
- Review code comments for implementation details
- Use browser DevTools for debugging (F12)

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **F11** | Toggle full screen |
| **F12** | Open Developer Tools |
| **Ctrl+R** | Refresh page |
| **Scroll** | Zoom in/out |

---

## Educational Resources

This tool is designed for:
- High school biology classes
- University cell biology courses
- Self-study and review
- Medical education
- Scientific communication

---

## Need Help?

1. Check the **README.md** for technical details
2. Review comments in JavaScript files
3. Inspect elements (F12) to understand structure
4. Experiment by hovering and clicking different parts

---

**Enjoy exploring mitochondrial biology! 🔬⚡**
