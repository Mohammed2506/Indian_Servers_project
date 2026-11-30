// 3D Mitochondria Model using Three.js
class Mitochondria3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.scene = new THREE.Scene();
        
        // Set canvas size
        this.canvas.width = this.canvas.clientWidth;
        this.canvas.height = this.canvas.clientHeight;
        
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.canvas.width / this.canvas.height,
            0.1,
            1000
        );
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        this.renderer.setSize(this.canvas.width, this.canvas.height);
        this.renderer.setClearColor(0x000000, 0); // transparent background

        this.camera.position.z = 240;

        // Lighting
        this.setupLighting();

        // Parts
        this.parts = {};
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();

        // Controls
        this.autoRotate = true;
        this.rotation = { x: 0.3, y: 0.5, z: 0 };
        this.targetRotation = { x: 0.3, y: 0.5, z: 0 };

        // Increased bending curvature for a more curved/curvy look
        this.curvature = 0.0052;

        this.buildMitochondrion();

        // Handle window resize & events
        window.addEventListener('resize', () => this.onWindowResize());
        canvas.addEventListener('click', (e) => this.onCanvasClick(e));
        canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
    }

    setupLighting() {
        // Hemisphere light (sky/ground light for balanced organic illumination, removes dark/muddy shadows)
        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x777777, 0.65);
        this.scene.add(hemiLight);

        // Directional light 1 (Main bright white key light)
        const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
        dirLight1.position.set(200, 250, 200);
        this.scene.add(dirLight1);

        // Directional light 2 (Subtle violet/blue fill light)
        const dirLight2 = new THREE.DirectionalLight(0xa78bfa, 0.4);
        dirLight2.position.set(-200, -200, 100);
        this.scene.add(dirLight2);
    }

    // Custom function to bend geometries along the Y-axis (creating the kidney bean shape)
    bendGeometry(geometry) {
        const posAttr = geometry.attributes.position;
        if (!posAttr) return;
        
        for (let i = 0; i < posAttr.count; i++) {
            let x = posAttr.getX(i);
            let y = posAttr.getY(i);
            let z = posAttr.getZ(i);
            
            // Curve towards negative X based on y squared
            x = x - this.curvature * (y * y);
            
            posAttr.setX(i, x);
        }
        geometry.computeVertexNormals();
    }

    buildMitochondrion() {
        const group = new THREE.Group();

        // Outer Membrane (Purple cutaway)
        this.createOuterMembrane(group);

        // Inner Membrane (Red cutaway)
        this.createInnerMembrane(group);

        // Matrix (Yellow cutaway)
        this.createMatrix(group);

        // Mitochondrial DNA (Blue rings)
        this.createDNA(group);

        // Ribosomes & Translation Complex "A"
        this.createRibosomes(group);

        // ATP Synthase complexes (Green stalked structures)
        this.createATPSynthase(group);

        this.scene.add(group);
        this.mitochondriaGroup = group;
    }

    createOuterMembrane(parentGroup) {
        const points = [
            new THREE.Vector2(0.001, -100),
            new THREE.Vector2(45, -80),
            new THREE.Vector2(50, -40),
            new THREE.Vector2(50, 40),
            new THREE.Vector2(45, 80),
            new THREE.Vector2(0.001, 100)
        ];

        // 243 degree lathe to leave a cutaway opening
        const geometry = new THREE.LatheGeometry(points, 64, 0, Math.PI * 1.35);
        this.bendGeometry(geometry);

        const material = new THREE.MeshPhongMaterial({
            color: 0x8b5cf6, // vibrant purple
            shininess: 100,
            specular: 0xffffff,
            transparent: true,
            opacity: 0.9, // high opacity for rich, solid color rendering
            emissive: 0x6d28d9, // deep purple glow
            emissiveIntensity: 0.2, // clean subtle glow
            side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData.partKey = 'outerMembrane';
        mesh.userData.clickable = true;
        mesh.userData.originalEmissive = 0.15;
        parentGroup.add(mesh);
        this.parts.outerMembrane = mesh;
    }

    createInnerMembrane(parentGroup) {
        const points = [
            new THREE.Vector2(0.001, -92),
            new THREE.Vector2(38, -75),
            new THREE.Vector2(42, -35),
            new THREE.Vector2(42, 35),
            new THREE.Vector2(38, 75),
            new THREE.Vector2(0.001, 92)
        ];

        const geometry = new THREE.LatheGeometry(points, 64, 0, Math.PI * 1.35);
        this.bendGeometry(geometry);

        const material = new THREE.MeshPhongMaterial({
            color: 0xef4444, // vibrant red
            shininess: 80,
            specular: 0xffffff,
            transparent: false, // make it solid to prevent muddy blending on light background
            emissive: 0xb91c1c, // rich crimson glow
            emissiveIntensity: 0.2,
            side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData.partKey = 'innerMembrane';
        mesh.userData.clickable = true;
        mesh.userData.originalEmissive = 0.15;
        parentGroup.add(mesh);
        this.parts.innerMembrane = mesh;

        // Add cristae folds
        this.addCristae(parentGroup);
    }

    addCristae(parentGroup) {
        // Heights of cristae folds along Y axis
        const heights = [-70, -50, -30, -10, 10, 30, 50, 70];
        
        heights.forEach((yVal, i) => {
            // Create a flattened, smooth sphere (ellipsoid) with subdivisions
            // so it bends into beautiful organic curves rather than a rigid box
            const geometry = new THREE.SphereGeometry(20, 32, 16);
            geometry.scale(1.0, 0.18, 0.8);
            
            // Positioning coordinates before bending
            geometry.translate(12, 0, 0); // shift from center
            geometry.rotateY(i * 1.5); // distribute rotation
            geometry.translate(0, yVal, 0); // move to height
            
            this.bendGeometry(geometry);

            const material = new THREE.MeshPhongMaterial({
                color: 0xef4444, // vibrant red
                shininess: 80,
                specular: 0xffffff,
                emissive: 0xb91c1c, // rich crimson glow
                emissiveIntensity: 0.25, // glowing margins
                side: THREE.FrontSide // frontside rendering avoids sorting artifacts on closed shapes
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.userData.partKey = 'cristae';
            mesh.userData.clickable = true;
            mesh.userData.originalEmissive = 0.15;
            parentGroup.add(mesh);
        });

        // Store one of them for general reference if needed
        this.parts.cristae = parentGroup.children[parentGroup.children.length - 1];
    }

    createMatrix(parentGroup) {
        const points = [
            new THREE.Vector2(0.001, -84),
            new THREE.Vector2(32, -68),
            new THREE.Vector2(35, -30),
            new THREE.Vector2(35, 30),
            new THREE.Vector2(32, 68),
            new THREE.Vector2(0.001, 84)
        ];

        const geometry = new THREE.LatheGeometry(points, 64, 0, Math.PI * 1.35);
        this.bendGeometry(geometry);

        const material = new THREE.MeshPhongMaterial({
            color: 0xfef08a, // vibrant yellow
            shininess: 30,
            transparent: true,
            opacity: 0.45, // translucent matrix
            emissive: 0xeab308, // warm gold inner glow
            emissiveIntensity: 0.3, // increased intensity to prevent shady shadows
            side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData.partKey = 'matrix';
        mesh.userData.clickable = true;
        mesh.userData.originalEmissive = 0.1;
        parentGroup.add(mesh);
        this.parts.matrix = mesh;
    }

    createDNA(parentGroup) {
        // Two DNA circular loops at different heights
        const dnaPositions = [
            { y: -45, rotX: Math.PI / 4, rotY: 0.2, offX: -10, offZ: 8 },
            { y: 45, rotX: -Math.PI / 4, rotY: -0.3, offX: 12, offZ: -8 }
        ];

        dnaPositions.forEach((pos, index) => {
            const geometry = new THREE.TorusGeometry(12, 1.8, 16, 64);
            
            // Transform geometry locally before bending
            geometry.rotateX(pos.rotX);
            geometry.rotateY(pos.rotY);
            geometry.translate(pos.offX, pos.y, pos.offZ);
            
            this.bendGeometry(geometry);

            const material = new THREE.MeshPhongMaterial({
                color: 0x3b82f6, // bright blue
                shininess: 95,
                emissive: 0x3b82f6, // glowing blue
                emissiveIntensity: 0.55 // boost emissive for visibility
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.userData.partKey = 'mitochondrialDNA';
            mesh.userData.clickable = true;
            mesh.userData.originalEmissive = 0.35;
            parentGroup.add(mesh);
        });

        this.parts.mitochondrialDNA = parentGroup.children[parentGroup.children.length - 1];
    }

    createRibosomes(parentGroup) {
        // 1. Individual Ribosomes in matrix
        const positions = [
            [-15, -60, 5],
            [12, -30, -8],
            [-18, -10, 10],
            [22, 10, 8],
            [-10, 55, -6],
            [15, 65, 5]
        ];

        positions.forEach(pos => {
            const geometry = new THREE.SphereGeometry(3, 16, 16);
            geometry.translate(...pos);
            this.bendGeometry(geometry);

            const material = new THREE.MeshPhongMaterial({
                color: 0x2563eb, // bright blue
                shininess: 50,
                emissive: 0x2563eb, // glowing blue
                emissiveIntensity: 0.55 // boost emissive for visibility
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.userData.partKey = 'ribosomes';
            mesh.userData.clickable = true;
            mesh.userData.originalEmissive = 0.35;
            parentGroup.add(mesh);
        });

        // 2. Ribosome Translation Complex "A" (mRNA loop + beads)
        const mRNAColor = 0x333333;
        const beadColors = [0x2563eb, 0x10b981, 0xfef08a, 0x2563eb, 0x10b981]; // Blue, Green, Yellow, Blue, Green
        
        // Torus mRNA loop
        const loopGeometry = new THREE.TorusGeometry(8, 0.6, 8, 32);
        loopGeometry.rotateX(Math.PI / 3);
        loopGeometry.translate(10, 25, -2);
        this.bendGeometry(loopGeometry);

        const loopMaterial = new THREE.MeshPhongMaterial({
            color: mRNAColor,
            emissive: mRNAColor,
            emissiveIntensity: 0.5 // increased glow
        });
        const loopMesh = new THREE.Mesh(loopGeometry, loopMaterial);
        loopMesh.userData.partKey = 'ribosomes';
        loopMesh.userData.clickable = true;
        loopMesh.userData.originalEmissive = 0.3;
        parentGroup.add(loopMesh);

        // Beads (ribosomes) along mRNA loop
        for (let j = 0; j < 5; j++) {
            const angle = (j / 5) * Math.PI * 2;
            // Coordinates of loop with radius 8 at (10, 25, -2) rotated in X
            const lx = Math.cos(angle) * 8;
            const lz = Math.sin(angle) * 8;
            
            // X-rotation projection (cos(60) = 0.5, sin(60) = 0.866)
            const rx = lx;
            const ry = -lz * 0.866;
            const rz = lz * 0.5;

            const beadGeometry = new THREE.SphereGeometry(1.8, 8, 8);
            beadGeometry.translate(10 + rx, 25 + ry, -2 + rz);
            this.bendGeometry(beadGeometry);

            const color = beadColors[j];
            const beadMaterial = new THREE.MeshPhongMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 0.6 // increased glow
            });

            const beadMesh = new THREE.Mesh(beadGeometry, beadMaterial);
            beadMesh.userData.partKey = 'ribosomes';
            beadMesh.userData.clickable = true;
            beadMesh.userData.originalEmissive = 0.45;
            parentGroup.add(beadMesh);
        }

        this.parts.ribosomes = parentGroup.children[parentGroup.children.length - 1];
    }

    createATPSynthase(parentGroup) {
        // Place green ATP Synthases at the edge of cristae along the Y axis
        const heights = [-70, -50, -30, -10, 10, 30, 50, 70];
        
        heights.forEach((yVal, i) => {
            const angle = i * 1.5;
            
            // Calculate tip/edge of crista box (radius ~ 32 from Y-axis)
            const px = Math.cos(angle) * 32;
            const pz = Math.sin(angle) * 32;
            
            // Stalk geometry standing on crista (vertical)
            const stalkGeometry = new THREE.CylinderGeometry(0.8, 0.8, 6, 8);
            stalkGeometry.translate(px, yVal + 3, pz);
            this.bendGeometry(stalkGeometry);

            // Head geometry
            const headGeometry = new THREE.SphereGeometry(1.8, 8, 8);
            headGeometry.translate(px, yVal + 6, pz);
            this.bendGeometry(headGeometry);

            const material = new THREE.MeshPhongMaterial({
                color: 0x10b981, // bright green
                shininess: 60,
                emissive: 0x10b981, // glowing green
                emissiveIntensity: 0.55 // boost emissive for visibility
            });

            const stalkMesh = new THREE.Mesh(stalkGeometry, material);
            stalkMesh.userData.partKey = 'atpSynthase';
            stalkMesh.userData.clickable = true;
            stalkMesh.userData.originalEmissive = 0.35;
            parentGroup.add(stalkMesh);

            const headMesh = new THREE.Mesh(headGeometry, material);
            headMesh.userData.partKey = 'atpSynthase';
            headMesh.userData.clickable = true;
            headMesh.userData.originalEmissive = 0.35;
            parentGroup.add(headMesh);
        });

        this.parts.atpSynthase = parentGroup.children[parentGroup.children.length - 1];
    }

    onCanvasClick(event) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / this.canvas.clientWidth) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / this.canvas.clientHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);

        const clickableObjects = this.getClickableObjects(this.mitochondriaGroup);
        const intersects = this.raycaster.intersectObjects(clickableObjects);

        if (intersects.length > 0) {
            const selected = intersects[0].object;
            const partKey = selected.userData.partKey;
            
            // Dispatch event with part info
            window.dispatchEvent(new CustomEvent('partSelected', {
                detail: { partKey }
            }));
        }
    }

    onMouseMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / this.canvas.clientWidth) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / this.canvas.clientHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const clickableObjects = this.getClickableObjects(this.mitochondriaGroup);
        const intersects = this.raycaster.intersectObjects(clickableObjects);

        // Change cursor on hover
        this.canvas.style.cursor = intersects.length > 0 ? 'pointer' : 'default';
    }

    getClickableObjects(group) {
        const objects = [];
        group.traverse(child => {
            if (child.userData.clickable) {
                objects.push(child);
            }
        });
        return objects;
    }

    // Highlight all meshes belonging to the selected partKey
    updateHighlight(partKey) {
        this.mitochondriaGroup.traverse(child => {
            if (child.userData.clickable && child.material) {
                const isMatch = child.userData.partKey === partKey;
                child.material.emissiveIntensity = isMatch ? 0.6 : (child.userData.originalEmissive || 0.25);
            }
        });
    }

    setAutoRotate(enabled) {
        this.autoRotate = enabled;
    }

    resetView() {
        this.targetRotation = { x: 0.3, y: 0.5, z: 0 };
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Auto-rotate
        if (this.autoRotate) {
            this.targetRotation.y += 0.004;
        }

        // Smooth rotation
        this.rotation.x += (this.targetRotation.x - this.rotation.x) * 0.05;
        this.rotation.y += (this.targetRotation.y - this.rotation.y) * 0.05;

        this.mitochondriaGroup.rotation.x = this.rotation.x;
        this.mitochondriaGroup.rotation.y = this.rotation.y;

        // Dispatch angle update
        const angle = Math.round((this.rotation.y * 180) / Math.PI) % 360;
        window.dispatchEvent(new CustomEvent('angleUpdated', {
            detail: { angle: angle < 0 ? angle + 360 : angle }
        }));

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}
