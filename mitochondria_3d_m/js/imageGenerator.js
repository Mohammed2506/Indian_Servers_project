// Generate mitochondria images from different angles using Canvas
class ImageGenerator {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 300;
        this.canvas.height = 300;
        this.ctx = this.canvas.getContext('2d');
    }

    generateMitochondriaImage(angle, zoom = 1) {
        // Clear canvas
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Add grid background
        this.drawGridBackground();

        // Translate to center
        this.ctx.save();
        this.ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
        this.ctx.scale(zoom, zoom);
        this.ctx.rotate((angle * Math.PI) / 180);

        // Draw mitochondrion
        this.drawMitochondrion();

        this.ctx.restore();

        // Add label
        this.drawLabel(angle);

        return this.canvas.toDataURL('image/png');
    }

    drawGridBackground() {
        this.ctx.strokeStyle = '#f0f0f0';
        this.ctx.lineWidth = 1;
        const gridSize = 30;

        for (let i = 0; i < this.canvas.width; i += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i);
            this.ctx.lineTo(this.canvas.width, i);
            this.ctx.stroke();
        }
    }

    drawMitochondrion() {
        const centerX = 0;
        const centerY = 0;
        const width = 80;
        const height = 150;

        // Outer membrane (dark red)
        this.ctx.fillStyle = 'rgba(255, 107, 107, 0.8)';
        this.ctx.strokeStyle = '#FF6B6B';
        this.ctx.lineWidth = 3;
        
        // Draw bean/oval shape
        this.drawRoundedEllipse(centerX, centerY, width, height);
        this.ctx.fill();
        this.ctx.stroke();

        // Inner membrane (teal)
        this.ctx.fillStyle = 'rgba(78, 205, 196, 0.7)';
        this.ctx.strokeStyle = '#4ECDC4';
        this.ctx.lineWidth = 2;
        this.drawRoundedEllipse(centerX, centerY, width - 15, height - 30);
        this.ctx.fill();
        this.ctx.stroke();

        // Cristae (light lines)
        this.ctx.strokeStyle = 'rgba(149, 225, 211, 0.6)';
        this.ctx.lineWidth = 2;
        
        for (let i = 0; i < 4; i++) {
            const xOffset = -width / 3 + (i * width / 6);
            this.ctx.beginPath();
            this.ctx.arc(centerX + xOffset, centerY - 20, 15, Math.PI * 0.3, Math.PI * 0.7);
            this.ctx.stroke();
        }

        // Matrix center (yellow)
        this.ctx.fillStyle = 'rgba(255, 230, 109, 0.6)';
        this.drawRoundedEllipse(centerX, centerY, width - 35, height - 60);
        this.ctx.fill();

        // Add details
        this.drawDetails(centerX, centerY, width, height);
    }

    drawRoundedEllipse(x, y, width, height) {
        this.ctx.beginPath();
        this.ctx.ellipse(x, y, width / 2, height / 2, 0, 0, Math.PI * 2);
    }

    drawDetails(centerX, centerY, width, height) {
        // DNA representation
        this.ctx.fillStyle = 'rgba(255, 107, 157, 0.8)';
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY + 40, 8, 0, Math.PI * 2);
        this.ctx.fill();

        // Ribosomes representation (small dots)
        this.ctx.fillStyle = 'rgba(255, 201, 61, 0.8)';
        const ribosomePositions = [
            [centerX - 20, centerY + 10],
            [centerX + 15, centerY - 10],
            [centerX - 10, centerY - 30],
            [centerX + 20, centerY + 20]
        ];

        ribosomePositions.forEach(pos => {
            this.ctx.beginPath();
            this.ctx.arc(pos[0], pos[1], 4, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawLabel(angle) {
        this.ctx.save();
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`${angle}° View`, this.canvas.width / 2, this.canvas.height - 15);
        this.ctx.restore();
    }

    generateAllAngles() {
        const images = {};
        const angles = [0, 45, 90, 135, 180, 225, 270, 315];
        
        angles.forEach(angle => {
            images[`angle_${angle}`] = this.generateMitochondriaImage(angle);
        });

        return images;
    }

    generateSliceView(sliceIndex = 0) {
        // Generate cross-section view
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawGridBackground();

        this.ctx.save();
        this.ctx.translate(this.canvas.width / 2, this.canvas.height / 2);

        // Draw cross-section
        // Outer circle
        this.ctx.fillStyle = 'rgba(255, 107, 107, 0.6)';
        this.ctx.strokeStyle = '#FF6B6B';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 60, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();

        // Inner circle
        this.ctx.fillStyle = 'rgba(78, 205, 196, 0.6)';
        this.ctx.strokeStyle = '#4ECDC4';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 45, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();

        // Matrix
        this.ctx.fillStyle = 'rgba(255, 230, 109, 0.6)';
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 25, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();

        this.ctx.save();
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Cross-Section', this.canvas.width / 2, this.canvas.height - 15);
        this.ctx.restore();

        return this.canvas.toDataURL('image/png');
    }
}

// Create global image generator
const imageGenerator = new ImageGenerator();
