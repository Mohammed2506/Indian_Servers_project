// AI Helper for Gemini API Integration
const AI_KEY_STORAGE_KEY = 'mitochondria_gemini_api_key';

const aiHelper = {
    // API Key Storage
    getApiKey() {
        return localStorage.getItem(AI_KEY_STORAGE_KEY) || '';
    },

    setApiKey(key) {
        if (key) {
            localStorage.setItem(AI_KEY_STORAGE_KEY, key.trim());
        } else {
            this.clearApiKey();
        }
    },

    clearApiKey() {
        localStorage.removeItem(AI_KEY_STORAGE_KEY);
    },

    hasApiKey() {
        return !!this.getApiKey();
    },

    // Main API Call
    async queryGemini(prompt, systemInstruction = '') {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('API key not found. Please configure your Gemini API key.');
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

        const requestBody = {
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ]
        };

        if (systemInstruction) {
            requestBody.systemInstruction = {
                parts: [
                    { text: systemInstruction }
                ]
            };
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.error?.message || `HTTP ${response.status} Error`;
                throw new Error(errorMessage);
            }

            const data = await response.json();
            const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (!textResponse) {
                throw new Error('Received empty response from the AI model.');
            }

            return textResponse;
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw error;
        }
    },

    // Specific Helper: Get dynamic explanation for a part
    async getPartExplanation(partName, location, question = '') {
        const systemInstruction = 
            "You are an expert cellular biology tutor explaining the structures of a mitochondrion. " +
            "Provide highly educational, accurate, and engaging explanations. " +
            "Always format your response with clean Markdown (use bullet points, bold text, or code blocks where appropriate). " +
            "Keep the response concise (under 150 words) so it fits in a clean dashboard UI. " +
            "Do not output greetings or conversational filler; dive straight into the content.";

        let prompt = `Structure Name: ${partName}\nLocation: ${location}\n`;
        if (question) {
            prompt += `User Question: ${question}\n\nPlease answer this specific question about ${partName} in the context of mitochondria.`;
        } else {
            prompt += `Please explain the structure, function, and importance of ${partName} in detail, specifically focusing on its bioenergetic or structural role in the cell.`;
        }

        return this.queryGemini(prompt, systemInstruction);
    }
};
