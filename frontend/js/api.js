// js/api.js
// Backend API Communication Module

class API {
    constructor() {
        this.baseURL = config.api.baseURL;
        this.isConnected = false;
    }

    /**
     * Check backend health
     */
    async checkHealth() {
        try {
            const response = await fetch(`${this.baseURL.replace('/api', '')}/health`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            this.isConnected = response.ok;
            return response.ok;
        } catch (error) {
            console.error('❌ Backend health check failed:', error);
            this.isConnected = false;
            return false;
        }
    }

    /**
     * Main solve problem endpoint
     * @param {string} problemType - Type of problem (pythagorean, compound-interest, etc.)
     * @param {Object} inputData - Input values from user
     */
    async solveProblem(problemType, inputData) {
        // Get backend type from config
        const problemConfig = config.problemTypes[problemType];
        const backendType = problemConfig?.backendType || problemType;
        
        console.log('📤 API Request:', { 
            frontendType: problemType, 
            backendType: backendType, 
            inputData 
        });

        try {
            const response = await fetch(`${this.baseURL}${config.api.endpoints.solve}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    problemId: `prob_${Date.now()}`,
                    problemType: backendType,  // ← Use backendType
                    inputData: inputData
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            console.log('📥 API Response:', data);

            if (!data.success) {
                throw new Error(data.message || 'Failed to solve problem');
            }

            return data;

        } catch (error) {
            console.error('❌ API Error:', error);
            throw error;
        }
    }

    /**
     * Update backend status in UI
     */
    updateStatus() {
        const statusEl = document.getElementById('backend-status');
        if (!statusEl) return;

        if (this.isConnected) {
            statusEl.textContent = '🟢 Connected';
            statusEl.style.color = '#10b981';
        } else {
            statusEl.textContent = '🔴 Disconnected';
            statusEl.style.color = '#ef4444';
        }
    }
}

// Create global API instance
const api = new API();

// Check backend on load
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🔌 Checking backend connection...');
    await api.checkHealth();
    api.updateStatus();
    
    if (!api.isConnected) {
        alert('⚠️ Warning: Cannot connect to backend server.\n\nPlease ensure the backend is running on ' + api.baseURL);
    }
});

console.log('✅ API module loaded');