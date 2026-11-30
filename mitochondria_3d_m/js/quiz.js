// Interactive Quiz Controller
class MitochondriaQuiz {
    constructor() {
        this.currentQuestion = null;
        this.score = 0;
        this.totalQuestionsAnswered = 0;
        this.activePartKey = null;

        // UI Selectors
        this.questionText = document.getElementById('quizQuestion');
        this.optionsContainer = document.getElementById('quizOptions');
        this.feedbackContainer = document.getElementById('quizFeedback');
        this.feedbackText = document.getElementById('quizFeedbackText');
        this.scoreDisplay = document.getElementById('quizScoreVal');
        this.totalDisplay = document.getElementById('quizTotalVal');
        this.nextBtn = document.getElementById('quizNextBtn');
        this.quizModeIndicator = document.getElementById('quizModeIndicator');

        // Bind next button
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.loadNextQuestion());
        }
    }

    init(activePartKey = null) {
        this.activePartKey = activePartKey;
        this.score = 0;
        this.totalQuestionsAnswered = 0;
        this.updateScoreboard();
        this.loadNextQuestion();
    }

    setPartKey(partKey) {
        this.activePartKey = partKey;
    }

    updateScoreboard() {
        if (this.scoreDisplay) this.scoreDisplay.textContent = this.score;
        if (this.totalDisplay) this.totalDisplay.textContent = this.totalQuestionsAnswered;
    }

    async loadNextQuestion() {
        // Reset UI state
        if (this.optionsContainer) this.optionsContainer.innerHTML = '';
        if (this.feedbackContainer) this.feedbackContainer.classList.add('hidden');
        if (this.nextBtn) this.nextBtn.classList.add('hidden');
        
        if (this.questionText) {
            this.questionText.innerHTML = '<div class="quiz-loading">Preparing question...<span class="pulse-dot"></span></div>';
        }

        const isAiActive = aiHelper.hasApiKey();

        if (this.quizModeIndicator) {
            this.quizModeIndicator.innerHTML = isAiActive 
                ? '<span class="mode-badge ai-active">🤖 Dynamic AI Mode</span>' 
                : '<span class="mode-badge offline">📄 Pre-set Biology Deck</span>';
        }

        try {
            if (isAiActive) {
                this.currentQuestion = await this.generateAiQuestion();
            } else {
                this.currentQuestion = this.getRandomFallbackQuestion();
            }

            this.renderQuestion();
        } catch (error) {
            console.error('Failed to load quiz question:', error);
            if (this.questionText) {
                this.questionText.innerHTML = `<span class="error-text">Failed to load AI question: ${error.message}</span>`;
            }
            
            // Fall back immediately on error
            if (isAiActive) {
                console.log('Falling back to static deck due to API error.');
                this.currentQuestion = this.getRandomFallbackQuestion();
                this.renderQuestion();
                if (this.quizModeIndicator) {
                    this.quizModeIndicator.innerHTML = '<span class="mode-badge offline">📄 Pre-set Biology Deck (API Fallback)</span>';
                }
            }
        }
    }

    getRandomFallbackQuestion() {
        // Choose a random question from FALLBACK_QUIZ_QUESTIONS
        // Try to filter by activePartKey if possible, otherwise choose random
        let filtered = FALLBACK_QUIZ_QUESTIONS;
        if (this.activePartKey) {
            const partInfo = getPartInfo(this.activePartKey);
            if (partInfo) {
                const nameLower = partInfo.name.toLowerCase();
                filtered = FALLBACK_QUIZ_QUESTIONS.filter(q => 
                    q.question.toLowerCase().includes(nameLower) || 
                    q.detailedExplanation.toLowerCase().includes(nameLower)
                );
            }
        }

        // If no matches for the part, use all questions
        if (filtered.length === 0) {
            filtered = FALLBACK_QUIZ_QUESTIONS;
        }

        const randomIndex = Math.floor(Math.random() * filtered.length);
        return filtered[randomIndex];
    }

    async generateAiQuestion() {
        // Prepare part context
        let partContext = "general mitochondria function and structure";
        if (this.activePartKey) {
            const partInfo = getPartInfo(this.activePartKey);
            if (partInfo) {
                partContext = `${partInfo.name} (located in the ${partInfo.location})`;
            }
        }

        const systemInstruction = 
            "You are a biological science quiz generator. " +
            "You must output a multiple-choice question about mitochondria. " +
            "Return the response STRICTLY as a valid JSON object. " +
            "Do not wrap it in markdown block quotes or text (e.g. do not use ```json or ```). " +
            "Ensure the JSON matches this structure:\n" +
            "{\n" +
            "  \"question\": \"string question text\",\n" +
            "  \"options\": [\"Option A\", \"Option B\", \"Option C\", \"Option D\"],\n" +
            "  \"correctAnswerIndex\": 0,\n" +
            "  \"detailedExplanation\": \"detailed explanation why the answer is correct\"\n" +
            "}";

        const prompt = `Please generate a challenging multiple-choice question focusing on ${partContext}. Make options distinct and educational.`;

        const responseText = await aiHelper.queryGemini(prompt, systemInstruction);

        // Sanitize response from common LLM markdown formatting
        let cleanJsonText = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();

        try {
            return JSON.parse(cleanJsonText);
        } catch (e) {
            console.error('Failed to parse JSON from AI response:', responseText);
            throw new Error('AI output was not in the correct format.');
        }
    }

    renderQuestion() {
        if (!this.currentQuestion) return;

        // Display question
        if (this.questionText) {
            this.questionText.textContent = this.currentQuestion.question;
        }

        // Display options
        if (this.optionsContainer) {
            this.optionsContainer.innerHTML = '';
            
            this.currentQuestion.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'quiz-option-btn';
                button.textContent = option;
                
                // Add click event
                button.addEventListener('click', () => this.handleAnswerSelect(index, button));
                
                this.optionsContainer.appendChild(button);
            });
        }
    }

    handleAnswerSelect(selectedIndex, selectedButton) {
        // Disable all buttons to prevent double clicking
        const buttons = this.optionsContainer.querySelectorAll('.quiz-option-btn');
        buttons.forEach(btn => btn.disabled = true);

        const correctIndex = this.currentQuestion.correctAnswerIndex;
        const isCorrect = selectedIndex === correctIndex;

        // Increment counts
        this.totalQuestionsAnswered++;
        if (isCorrect) {
            this.score++;
            selectedButton.classList.add('correct');
        } else {
            selectedButton.classList.add('incorrect');
            // Highlight correct one in green
            if (buttons[correctIndex]) {
                buttons[correctIndex].classList.add('correct');
            }
        }

        this.updateScoreboard();

        // Show feedback card
        if (this.feedbackContainer && this.feedbackText) {
            this.feedbackContainer.classList.remove('hidden');
            this.feedbackText.innerHTML = `
                <div class="feedback-heading ${isCorrect ? 'text-correct' : 'text-incorrect'}">
                    ${isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                </div>
                <p class="feedback-desc">${this.currentQuestion.detailedExplanation}</p>
            `;
        }

        // Show next button
        if (this.nextBtn) {
            this.nextBtn.classList.remove('hidden');
        }
    }
}
