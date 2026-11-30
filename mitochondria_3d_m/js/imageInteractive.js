// Interactive Image Handler for Mitochondria Diagram
class ImageInteractive {
    constructor() {
        this.image = document.getElementById('mitochondriaImage');
        this.tooltip = document.getElementById('tooltip');
        this.summaryContent = document.getElementById('summaryContent');
        this.highlightedPart = null;
        this.initialized = false;
        
        // Define hotspot regions based on the mitochondria diagram
        this.hotspots = [
            {
                name: 'Outer Membrane',
                partKey: 'outerMembrane',
                region: 'bottom-outer',
                description: 'The outer phospholipid bilayer (OMM)',
                coords: [0, 320, 350, 380] // Bottom purple area
            },
            {
                name: 'Inner Membrane',
                partKey: 'innerMembrane',
                region: 'inner-red',
                description: 'The inner membrane (IMM)',
                coords: [20, 280, 330, 320]
            },
            {
                name: 'Cristae',
                partKey: 'cristae',
                region: 'red-folds',
                description: 'Folded structures (Cristae)',
                coords: [30, 60, 320, 200]
            },
            {
                name: 'Matrix',
                partKey: 'matrix',
                region: 'center-yellow',
                description: 'Central compartment (CM)',
                coords: [80, 100, 250, 250]
            },
            {
                name: 'Intermembrane Space',
                partKey: 'intermembraneSpace',
                region: 'space-between',
                description: 'Space between membranes',
                coords: [280, 280, 350, 360]
            },
            {
                name: 'Mitochondrial DNA',
                partKey: 'mitochondrialDNA',
                region: 'dna-blue',
                description: 'DNA (blue structures)',
                coords: [10, 120, 70, 200]
            },
            {
                name: '70S Ribosomes',
                partKey: 'ribosomes',
                region: 'ribosomes',
                description: 'Small ribosomes (blue dots)',
                coords: [150, 150, 280, 230]
            },
            {
                name: 'ATP Synthase',
                partKey: 'atpSynthase',
                region: 'atp-synthase',
                description: 'ATP producing complex',
                coords: [280, 120, 350, 200]
            }
        ];

        this.init();
    }

    init() {
        if (!this.image || this.initialized) return;
        this.initialized = true;

        // Add mouse move listener to image
        this.image.addEventListener('mousemove', (e) => this.handleImageMouseMove(e));
        this.image.addEventListener('mouseleave', () => this.hideTooltip());
        this.image.addEventListener('click', (e) => this.handleImageClick(e));

        // Cross-linking: Highlight image when legend is hovered
        document.addEventListener('mouseover', (e) => {
            const partItem = e.target.closest('.part-item');
            if (partItem) {
                const partKey = partItem.dataset.partKey;
                this.highlightPartOnImage(partKey);
            }
        });

        document.addEventListener('mouseout', (e) => {
            const partItem = e.target.closest('.part-item');
            if (partItem) {
                this.unhighlightPartOnImage();
            }
        });
    }

    handleImageMouseMove(e) {
        const rect = this.image.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Check which hotspot is being hovered
        let foundHotspot = null;
        for (let hotspot of this.hotspots) {
            if (this.isPointInHotspot(x, y, hotspot, rect.width, rect.height)) {
                foundHotspot = hotspot;
                break;
            }
        }

        if (foundHotspot) {
            this.showTooltip(e.clientX, e.clientY, foundHotspot);
            this.highlightPartOnImage(foundHotspot.partKey);
            
            // Dispatch hover event to update quick summary and legend
            window.dispatchEvent(new CustomEvent('partSelected', {
                detail: { partKey: foundHotspot.partKey }
            }));
        } else {
            this.hideTooltip();
            this.unhighlightPartOnImage();
        }
    }

    handleImageClick(e) {
        const rect = this.image.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Check which hotspot was clicked
        for (let hotspot of this.hotspots) {
            if (this.isPointInHotspot(x, y, hotspot, rect.width, rect.height)) {
                window.dispatchEvent(new CustomEvent('partSelected', {
                    detail: { partKey: hotspot.partKey }
                }));
                this.hideTooltip();
                break;
            }
        }
    }

    isPointInHotspot(x, y, hotspot, imageWidth, imageHeight) {
        // Hotspots are defined as percentage/relative coordinates
        // Calculate actual pixel coordinates based on image size
        
        // The image aspect ratio is roughly 350x300
        const imageAspect = 350 / 300;
        const displayAspect = imageWidth / imageHeight;
        
        let scale = 1;
        let offsetX = 0;
        let offsetY = 0;
        
        if (displayAspect > imageAspect) {
            // Image is wider, scale based on height
            scale = imageHeight / 300;
            offsetX = (imageWidth - (350 * scale)) / 2;
        } else {
            // Image is taller, scale based on width
            scale = imageWidth / 350;
            offsetY = (imageHeight - (300 * scale)) / 2;
        }
        
        const [x1, y1, x2, y2] = hotspot.coords.map(c => c * scale);
        
        const actualX1 = x1 + offsetX;
        const actualY1 = y1 + offsetY;
        const actualX2 = x2 + offsetX;
        const actualY2 = y2 + offsetY;
        
        return x >= actualX1 && x <= actualX2 && y >= actualY1 && y <= actualY2;
    }

    showTooltip(pageX, pageY, hotspot) {
        this.tooltip.innerHTML = `
            <div class="tooltip-name">${hotspot.name}</div>
            <div class="tooltip-desc">${hotspot.description}</div>
        `;
        this.tooltip.classList.add('visible');

        // Position tooltip near cursor
        let left = pageX + 15;
        let top = pageY + 15;

        // Prevent tooltip from going off screen
        const tooltipWidth = 250;
        const tooltipHeight = 80;
        
        if (left + tooltipWidth > window.innerWidth) {
            left = pageX - tooltipWidth - 15;
        }
        if (top + tooltipHeight > window.innerHeight) {
            top = pageY - tooltipHeight - 15;
        }

        this.tooltip.style.left = left + 'px';
        this.tooltip.style.top = top + 'px';
    }

    hideTooltip() {
        this.tooltip.classList.remove('visible');
    }

    highlightPartOnImage(partKey) {
        if (this.highlightedPart !== partKey) {
            this.image.style.opacity = '0.85';
            this.highlightedPart = partKey;
        }
    }

    unhighlightPartOnImage() {
        this.image.style.opacity = '1';
        this.highlightedPart = null;
    }
}

// Tooltip styles
const tooltipStyles = `
.tooltip-name {
    font-weight: bold;
    margin-bottom: 4px;
    color: #fff;
}

.tooltip-desc {
    font-size: 12px;
    color: #ddd;
}
`;

// Add tooltip styles to page
const styleElement = document.createElement('style');
styleElement.textContent = tooltipStyles;
document.head.appendChild(styleElement);

// Initialize image interactive on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('mitochondriaImage')) {
        window.imageInteractive = new ImageInteractive();
    }
});
