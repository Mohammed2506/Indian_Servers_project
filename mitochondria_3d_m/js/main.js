// Main Application Controller
class MitochondriaApp {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.summaryContent = document.getElementById('summaryContent');
        this.imageGallery = document.getElementById('imageGallery');
        this.rotateBtn = document.getElementById('rotateBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.angleDisplay = document.getElementById('angleDisplay');
        this.partsList = document.getElementById('partsList');
        this.toggle3DBtn = document.getElementById('toggle3D');
        this.canvas3DContainer = document.getElementById('canvas3DContainer');
        this.imageContainer = document.querySelector('.image-container');

        // Quick Summary Box elements
        this.quickSummaryBox = document.getElementById('quickSummaryBox');
        this.quickSummaryColor = document.getElementById('quickSummaryColor');
        this.quickSummaryTitle = document.getElementById('quickSummaryTitle');
        this.quickSummaryText = document.getElementById('quickSummaryText');
        this.quickSummaryLocation = document.getElementById('quickSummaryLocation');
        this.closeQuickSummaryBtn = document.getElementById('closeQuickSummary');
        this.viewFullDetailsBtn = document.getElementById('viewFullDetailsBtn');

        // Tabs selectors
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');

        // AI Explainer selectors
        this.toggleApiSettingsBtn = document.getElementById('toggleApiSettings');
        this.apiSettingsContent = document.getElementById('apiSettingsContent');
        this.apiKeyInput = document.getElementById('geminiApiKeyInput');
        this.saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
        this.clearApiKeyBtn = document.getElementById('clearApiKeyBtn');
        this.apiKeyStatus = document.getElementById('apiKeyStatus');
        this.chatInput = document.getElementById('chatInput');
        this.sendChatBtn = document.getElementById('sendChatBtn');
        this.chatLog = document.getElementById('chatLog');
        this.quickChips = document.getElementById('quickChips');

        // Active State
        this.is3DMode = false;
        this.mitochondria = null;
        this.activePartKey = null;

        // Initialize Quiz
        this.quiz = new MitochondriaQuiz();

        this.init();
    }

    init() {
        // Initialize image interactive
        if (window.imageInteractive) {
            window.imageInteractive.init();
        }

        // Initialize tab switching
        this.setupTabs();

        // Initialize AI components
        this.setupAiExplainer();

        // Initialize event listeners
        this.setupEventListeners();

        // Populate parts legend
        this.populatePartsList();

        // Load reference images
        this.loadReferenceImages();

        // Show initial placeholder
        this.showPlaceholder();

        // Initialize quiz deck
        this.quiz.init();
    }

    setupTabs() {
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;

                // Active button highlight
                this.tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Toggle tabs visibility
                this.tabContents.forEach(content => {
                    if (content.id === `tab-${targetTab}`) {
                        content.classList.add('active');
                    } else {
                        content.classList.remove('active');
                    }
                });

                // If switching to quiz, sync the current active part key
                if (targetTab === 'quiz') {
                    this.quiz.setPartKey(this.activePartKey);
                }
            });
        });
    }

    setupAiExplainer() {
        // Collapsible API Settings
        if (this.toggleApiSettingsBtn && this.apiSettingsContent) {
            this.toggleApiSettingsBtn.addEventListener('click', () => {
                this.apiSettingsContent.classList.toggle('hidden');
            });
        }

        // Load saved key and render status
        const savedKey = aiHelper.getApiKey();
        if (this.apiKeyInput) {
            this.apiKeyInput.value = savedKey;
        }
        this.updateApiKeyStatus(!!savedKey);

        // Save Key action
        if (this.saveApiKeyBtn && this.apiKeyInput) {
            this.saveApiKeyBtn.addEventListener('click', () => {
                const key = this.apiKeyInput.value.trim();
                if (key) {
                    aiHelper.setApiKey(key);
                    this.updateApiKeyStatus(true);
                    this.appendChatMessage('ai', 'API Key saved successfully! I am now ready to generate dynamic explanations and custom quiz questions.');
                    // Enable inputs
                    this.chatInput.disabled = false;
                    this.sendChatBtn.disabled = false;
                    // Reload quiz question in AI mode
                    this.quiz.loadNextQuestion();
                } else {
                    this.updateApiKeyStatus(false);
                }
            });
        }

        // Clear Key action
        if (this.clearApiKeyBtn) {
            this.clearApiKeyBtn.addEventListener('click', () => {
                aiHelper.clearApiKey();
                if (this.apiKeyInput) this.apiKeyInput.value = '';
                this.updateApiKeyStatus(false);
                this.appendChatMessage('ai', 'API Key cleared. Falling back to pre-set biology decks.');
                // Disable chat
                this.chatInput.disabled = true;
                this.sendChatBtn.disabled = true;
                // Reload quiz question in Offline mode
                this.quiz.loadNextQuestion();
            });
        }

        // Send Chat action
        if (this.sendChatBtn && this.chatInput) {
            this.sendChatBtn.addEventListener('click', () => this.handleUserQuery());
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleUserQuery();
            });
        }

        // Quick action chips
        if (this.quickChips) {
            const chips = this.quickChips.querySelectorAll('.chip-btn');
            chips.forEach(chip => {
                chip.addEventListener('click', () => {
                    const query = chip.dataset.query;
                    if (this.chatInput && !this.chatInput.disabled) {
                        this.chatInput.value = query;
                        this.handleUserQuery();
                    } else {
                        alert('Please configure your Gemini API Key first to enable AI Q&A.');
                    }
                });
            });
        }
    }

    updateApiKeyStatus(hasKey) {
        if (!this.apiKeyStatus) return;

        if (hasKey) {
            this.apiKeyStatus.textContent = 'API Key Configured ✓';
            this.apiKeyStatus.className = 'key-status-text success';
            if (this.chatInput) this.chatInput.disabled = false;
            if (this.sendChatBtn) this.sendChatBtn.disabled = false;
            if (this.chatInput) this.chatInput.placeholder = 'Ask a question about this structure...';
        } else {
            this.apiKeyStatus.textContent = 'No API Key Configured (Static Fallback Active)';
            this.apiKeyStatus.className = 'key-status-text error';
            if (this.chatInput) this.chatInput.disabled = true;
            if (this.sendChatBtn) this.sendChatBtn.disabled = true;
            if (this.chatInput) this.chatInput.placeholder = 'Enter API Key above to unlock AI explainer...';
        }
    }

    async handleUserQuery() {
        const queryText = this.chatInput.value.trim();
        if (!queryText) return;

        // Clear input
        this.chatInput.value = '';

        // Add user bubble
        this.appendChatMessage('user', queryText);

        // Add AI loading bubble
        const loadingId = this.appendLoadingMessage();

        try {
            let reply = '';
            if (this.activePartKey) {
                const partInfo = getPartInfo(this.activePartKey);
                reply = await aiHelper.getPartExplanation(partInfo.name, partInfo.location, queryText);
            } else {
                // General mitochondria query
                reply = await aiHelper.queryGemini(
                    queryText, 
                    "You are an expert cellular biology tutor explaining mitochondria structures. Always format your responses in clean Markdown (bold text, bullet points). Keep explanations under 150 words."
                );
            }

            // Remove loading and append answer
            this.removeLoadingMessage(loadingId);
            this.appendChatMessage('ai', reply);
        } catch (error) {
            this.removeLoadingMessage(loadingId);
            this.appendChatMessage('ai', `Sorry, I encountered an error: ${error.message}. Please check your API key and connection.`);
        }
    }

    appendChatMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        
        if (sender === 'ai') {
            messageDiv.innerHTML = this.formatMarkdown(text);
        } else {
            messageDiv.textContent = text;
        }

        this.chatLog.appendChild(messageDiv);
        this.chatLog.scrollTop = this.chatLog.scrollHeight;
    }

    appendLoadingMessage() {
        const loadingId = 'loading-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message ai loading-msg';
        messageDiv.id = loadingId;
        messageDiv.innerHTML = 'AI is thinking<span class="pulse-dot"></span>';

        this.chatLog.appendChild(messageDiv);
        this.chatLog.scrollTop = this.chatLog.scrollHeight;
        return loadingId;
    }

    removeLoadingMessage(id) {
        const loadingEl = document.getElementById(id);
        if (loadingEl) {
            loadingEl.remove();
        }
    }

    formatMarkdown(text) {
        if (!text) return '';
        // Escape HTML
        let escaped = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        // Bold: **text**
        escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Bullets: * or - at start of line
        escaped = escaped.split('\n').map(line => {
            const trimmed = line.trim();
            if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
                return `<li>${trimmed.substring(2)}</li>`;
            }
            return line;
        }).join('\n');
        
        // Wrap lists
        escaped = escaped.replace(/(<li>.*?<\/li>)/gs, '<ul>$1</ul>');
        escaped = escaped.replace(/<\/ul>\s*<ul>/g, ''); // merge sequential uls

        // Paragraphs (split by double newlines)
        escaped = escaped.split(/\n\n+/).map(p => {
            const trimmed = p.trim();
            if (trimmed.startsWith('<ul>') || trimmed.startsWith('<li>')) return p;
            return `<p>${p.replace(/\n/g, '<br>')}</p>`;
        }).join('');
        
        return escaped;
    }

    setupEventListeners() {
        // 3D toggle button
        this.toggle3DBtn.addEventListener('click', () => {
            this.toggle3DMode();
        });

        // Rotation button (if in 3D mode)
        if (this.rotateBtn) {
            this.rotateBtn.addEventListener('click', () => {
                if (this.mitochondria) {
                    this.mitochondria.setAutoRotate(!this.mitochondria.autoRotate);
                    this.rotateBtn.textContent = this.mitochondria.autoRotate ? 'Pause Rotation' : 'Auto Rotate';
                    this.rotateBtn.classList.toggle('active');
                }
            });
        }

        // Reset button
        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', () => {
                if (this.mitochondria) {
                    this.mitochondria.resetView();
                }
            });
        }

        // Unified Part Selection
        window.addEventListener('partSelected', (event) => {
            const partKey = event.detail.partKey;
            this.activePartKey = partKey;

            this.displayPartInfo(partKey);
            this.displayQuickSummary(partKey);
            this.highlightPartInLegend(partKey);

            // Sync with Quiz controller
            this.quiz.setPartKey(partKey);

            // Update AI assistant inputs and context
            if (this.chatInput) {
                const partInfo = getPartInfo(partKey);
                if (partInfo) {
                    this.chatInput.placeholder = `Ask a question about the ${partInfo.name}...`;
                    
                    // Automatically append a system/guidance notification in log
                    const infoMsg = document.createElement('div');
                    infoMsg.className = 'chat-message ai system-notification';
                    infoMsg.style.fontStyle = 'italic';
                    infoMsg.style.opacity = '0.7';
                    infoMsg.style.fontSize = '0.8em';
                    infoMsg.style.background = 'none';
                    infoMsg.style.border = 'none';
                    infoMsg.style.padding = '4px 0';
                    infoMsg.textContent = `🎯 Switched AI context to: ${partInfo.name}`;
                    
                    this.chatLog.appendChild(infoMsg);
                    this.chatLog.scrollTop = this.chatLog.scrollHeight;
                }
            }

            // Highlight part in 3D model if active
            if (this.mitochondria) {
                this.mitochondria.updateHighlight(partKey);
            }
        });

        // Angle update from 3D model
        window.addEventListener('angleUpdated', (event) => {
            if (this.angleDisplay) {
                this.angleDisplay.textContent = event.detail.angle + '°';
            }
        });

        // Close Quick Summary Box
        if (this.closeQuickSummaryBtn) {
            this.closeQuickSummaryBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.quickSummaryBox) {
                    this.quickSummaryBox.classList.add('hidden');
                }
            });
        }

        // Scroll to Full Details / Switch tab
        if (this.viewFullDetailsBtn) {
            this.viewFullDetailsBtn.addEventListener('click', () => {
                // Switch to info tab
                const infoTabBtn = document.querySelector('[data-tab="info"]');
                if (infoTabBtn) {
                    infoTabBtn.click();
                }

                const summaryPanel = document.querySelector('.summary-panel');
                if (summaryPanel) {
                    summaryPanel.scrollIntoView({ behavior: 'smooth' });
                    summaryPanel.style.transition = 'outline 0.3s ease';
                    summaryPanel.style.outline = '4px solid #667eea';
                    setTimeout(() => {
                        summaryPanel.style.outline = 'none';
                    }, 1200);
                }
            });
        }
    }

    toggle3DMode() {
        this.is3DMode = !this.is3DMode;

        if (this.is3DMode) {
            // Switch to 3D mode
            this.imageContainer.style.display = 'none';
            this.canvas3DContainer.style.display = 'block';
            this.toggle3DBtn.textContent = 'Show 2D Image';

            // Initialize 3D model if not already done
            if (!this.mitochondria) {
                this.mitochondria = new Mitochondria3D(this.canvas);
                this.mitochondria.animate();
            }
        } else {
            // Switch back to 2D image
            this.imageContainer.style.display = 'flex';
            this.canvas3DContainer.style.display = 'none';
            this.toggle3DBtn.textContent = 'Show 3D Model';
        }
    }

    populatePartsList() {
        const parts = getAllParts();
        
        parts.forEach(partKey => {
            const partInfo = getPartInfo(partKey);
            if (!partInfo) return;

            const partItem = document.createElement('div');
            partItem.className = 'part-item';
            partItem.dataset.partKey = partKey;

            const colorDot = document.createElement('div');
            colorDot.className = 'part-color';
            colorDot.style.backgroundColor = `#${partInfo.color.toString(16).padStart(6, '0')}`;

            const label = document.createElement('div');
            label.className = 'part-label';
            label.textContent = partInfo.name;

            partItem.appendChild(colorDot);
            partItem.appendChild(label);

            // Dispatch selection on click & hover
            partItem.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('partSelected', {
                    detail: { partKey }
                }));
            });

            partItem.addEventListener('mouseenter', () => {
                window.dispatchEvent(new CustomEvent('partSelected', {
                    detail: { partKey }
                }));
            });

            this.partsList.appendChild(partItem);
        });
    }

    highlightPartInLegend(partKey) {
        document.querySelectorAll('.part-item').forEach(item => {
            item.classList.remove('highlight');
        });

        const activeItem = document.querySelector(`[data-part-key="${partKey}"]`);
        if (activeItem) {
            activeItem.classList.add('highlight');
        }
    }

    displayQuickSummary(partKey) {
        const partInfo = getPartInfo(partKey);
        if (!partInfo || !this.quickSummaryBox) return;

        // Set color badge
        const colorHex = `#${partInfo.color.toString(16).padStart(6, '0')}`;
        this.quickSummaryColor.style.backgroundColor = colorHex;
        this.quickSummaryColor.style.boxShadow = `0 0 10px ${colorHex}`;

        // Set text contents
        this.quickSummaryTitle.textContent = partInfo.name;
        this.quickSummaryText.textContent = partInfo.quickSummary || partInfo.description;
        
        // Shorthand for location
        const locationShort = partInfo.location.split(' of ')[0];
        this.quickSummaryLocation.textContent = locationShort;

        // Show the box
        this.quickSummaryBox.classList.remove('hidden');
    }

    displayPartInfo(partKey) {
        const partInfo = getPartInfo(partKey);
        
        if (!partInfo) {
            this.showPlaceholder();
            return;
        }

        let html = `
            <h3>${partInfo.name}</h3>
            <p><strong>Description:</strong> ${partInfo.description}</p>
            
            <div class="info-section">
                <h4>Function</h4>
                <p>${partInfo.function}</p>
            </div>
 
            <div class="info-section">
                <h4>Location</h4>
                <p>${partInfo.location}</p>
            </div>
 
            <div class="info-section">
                <h4>Key Details</h4>
                <ul>
        `;

        partInfo.details.forEach(detail => {
            html += `<li>${detail}</li>`;
        });

        html += `
                </ul>
            </div>
        `;

        this.summaryContent.innerHTML = html;
    }

    showPlaceholder() {
        this.summaryContent.innerHTML = 
            '<p class="placeholder">Hover or click on a mitochondrial part to view details</p>';
        if (this.quickSummaryBox) {
            this.quickSummaryBox.classList.add('hidden');
        }
    }

    loadReferenceImages() {
        const angles = [0, 45, 90, 135];
        
        angles.forEach(angle => {
            const imageData = imageGenerator.generateMitochondriaImage(angle, 1.2);
            
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            
            const img = document.createElement('img');
            img.src = imageData;
            img.alt = `Mitochondria view at ${angle}°`;
            
            img.addEventListener('click', () => {
                this.showImageInfo(angle);
            });
            
            galleryItem.appendChild(img);
            this.imageGallery.appendChild(galleryItem);
        });

        // Add cross-section view
        const crossSectionData = imageGenerator.generateSliceView();
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = crossSectionData;
        img.alt = 'Mitochondria cross-section';
        
        img.addEventListener('click', () => {
            this.showImageInfo('cross-section');
        });
        
        galleryItem.appendChild(img);
        this.imageGallery.appendChild(galleryItem);
    }

    showImageInfo(viewType) {
        let info = '';
        
        if (viewType === 'cross-section') {
            info = `
                <h3>Cross-Section View</h3>
                <p><strong>View Type:</strong> Transverse cross-section</p>
                <div class="info-section">
                    <h4>Visible Structures</h4>
                    <ul>
                        <li>Outer membrane (purple)</li>
                        <li>Intermembrane space (light purple)</li>
                        <li>Inner membrane (red)</li>
                        <li>Matrix (yellow)</li>
                        <li>Mitochondrial DNA (blue)</li>
                        <li>70S Ribosomes (blue)</li>
                    </ul>
                </div>
            `;
        } else {
            info = `
                <h3>3D View - ${viewType}° Angle</h3>
                <p><strong>View Angle:</strong> ${viewType}° rotation</p>
                <div class="info-section">
                    <h4>Observation Tips</h4>
                    <ul>
                        <li>Notice the elongated, kidney-bean shaped structure</li>
                        <li>Observe the purple outer membrane cutaway</li>
                        <li>Observe red cristae folding in the inner membrane</li>
                        <li>Identify the dense yellow matrix interior</li>
                        <li>Look for circular blue DNA and ribosome complexes</li>
                    </ul>
                </div>
            `;
        }

        this.summaryContent.innerHTML = info;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MitochondriaApp();
});

