class FakeAccountDetector {
    constructor() {
        this.form = document.getElementById('detectorForm');
        this.loading = document.getElementById('loading');
        this.resultContainer = document.getElementById('resultContainer');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = this.getFormData();
        if (!this.validateForm(formData)) return;

        this.showLoading();
        
        // Simulate API call delay
        await this.delay(2000);
        
        const result = this.analyzeAccount(formData);
        this.displayResult(result);
    }

    getFormData() {
        return {
            username: document.getElementById('username').value.trim(),
            platform: document.getElementById('platform').value,
            followers: document.getElementById('followers').value,
            accountAge: document.getElementById('accountAge').value.trim()
        };
    }

    validateForm(data) {
        if (!data.username || !data.platform) {
            alert('Please fill in required fields');
            return false;
        }
        return true;
    }

    showLoading() {
        this.resultContainer.style.display = 'none';
        this.loading.style.display = 'block';
        this.analyzeBtn.disabled = true;
    }

    hideLoading() {
        this.loading.style.display = 'none';
        this.analyzeBtn.disabled = false;
    }

    analyzeAccount(data) {
        // Sophisticated fake account detection algorithm
        const factors = this.calculateRiskFactors(data);
        const score = this.calculateAuthenticityScore(factors);
        
        return {
            score,
            status: this.getAccountStatus(score),
            factors: factors,
            recommendations: this.generateRecommendations(score, factors)
        };
    }

    calculateRiskFactors(data) {
        const factors = [];
        
        // Username analysis
        const usernameRisk = this.analyzeUsername(data.username);
        factors.push({
            name: 'Username Pattern',
            status: usernameRisk.status,
            description: usernameRisk.description,
            icon: usernameRisk.icon
        });

        // Follower analysis
        if (data.followers) {
            const followerRisk = this.analyzeFollowers(parseInt(data.followers), data.platform);
            factors.push({
                name: 'Follower Count',
                status: followerRisk.status,
                description: followerRisk.description,
                icon: followerRisk.icon
            });
        }

        // Account age analysis
        if (data.accountAge) {
            const ageRisk = this.analyzeAccountAge(data.accountAge);
            factors.push({
                name: 'Account Age',
                status: ageRisk.status,
                description: ageRisk.description,
                icon: ageRisk.icon
            });
        }

        // Platform-specific analysis
        const platformRisk = this.analyzePlatform(data.platform);
        factors.push({
            name: 'Platform Risk',
            status: platformRisk.status,
            description: platformRisk.description,
            icon: platformRisk.icon
        });

        return factors;
    }

    analyzeUsername(username) {
        const cleanUsername = username.replace(/[@\/]/g, '');
        
        // Check for suspicious patterns
        const hasNumbers = /\d{3,}/.test(cleanUsername);
        const hasRandomChars = /[_\-\.]{2,}/.test(cleanUsername);
        const isVeryLong = cleanUsername.length > 20;
        const isVeryShort = cleanUsername.length < 3;
        
        if (hasNumbers && hasRandomChars) {
            return {
                status: 'negative',
                description: 'Suspicious random pattern detected',
                icon: 'fas fa-exclamation-triangle'
            };
        } else if (isVeryShort || isVeryLong) {
            return {
                status: 'neutral',
                description: 'Unusual username length',
                icon: 'fas fa-question-circle'
            };
        } else {
            return {
                status: 'positive',
                description: 'Normal username pattern',
                icon: 'fas fa-check-circle'
            };
        }
    }

    analyzeFollowers(count, platform) {
        const platformThresholds = {
            twitter: { low: 50, high: 10000 },
            instagram: { low: 100, high: 50000 },
            facebook: { low: 20, high: 5000 },
            linkedin: { low: 50, high: 2000 },
            tiktok: { low: 100, high: 100000 }
        };

        const threshold = platformThresholds[platform] || { low: 50, high: 10000 };

        if (count < threshold.low) {
            return {
                status: 'neutral',
                description: 'Low follower count',
                icon: 'fas fa-users'
            };
        } else if (count > threshold.high) {
            return {
                status: 'negative',
                description: 'Unusually high follower count',
                icon: 'fas fa-exclamation-triangle'
            };
        } else {
            return {
                status: 'positive',
                description: 'Normal follower range',
                icon: 'fas fa-check-circle'
            };
        }
    }

    analyzeAccountAge(ageStr) {
        const ageInMonths = this.parseAccountAge(ageStr);
        
        if (ageInMonths < 1) {
            return {
                status: 'negative',
                description: 'Very new account',
                icon: 'fas fa-exclamation-triangle'
            };
        } else if (ageInMonths < 6) {
            return {
                status: 'neutral',
                description: 'Relatively new account',
                icon: 'fas fa-clock'
            };
        } else {
            return {
                status: 'positive',
                description: 'Established account',
                icon: 'fas fa-check-circle'
            };
        }
    }

    parseAccountAge(ageStr) {
        const yearMatch = ageStr.match(/(\d+)\s*year/i);
        const monthMatch = ageStr.match(/(\d+)\s*month/i);
        
        let months = 0;
        if (yearMatch) months += parseInt(yearMatch[1]) * 12;
        if (monthMatch) months += parseInt(monthMatch[1]);
        
        return months;
    }

    analyzePlatform(platform) {
        const platformRisks = {
            twitter: { risk: 'medium', description: 'Moderate fake account prevalence' },
            instagram: { risk: 'high', description: 'High fake account activity' },
            facebook: { risk: 'low', description: 'Strong verification systems' },
            linkedin: { risk: 'low', description: 'Professional network with verification' },
            tiktok: { risk: 'high', description: 'High bot activity reported' }
        };

        const risk = platformRisks[platform] || { risk: 'medium', description: 'Unknown platform risk' };
        
        return {
            status: risk.risk === 'low' ? 'positive' : risk.risk === 'high' ? 'negative' : 'neutral',
            description: risk.description,
            icon: 'fas fa-globe'
        };
    }

    calculateAuthenticityScore(factors) {
        let score = 70; // Base score
        
        factors.forEach(factor => {
            switch (factor.status) {
                case 'positive':
                    score += 10;
                    break;
                case 'negative':
                    score -= 20;
                    break;
                case 'neutral':
                    score -= 5;
                    break;
            }
        });

        return Math.max(0, Math.min(100, score));
    }

    getAccountStatus(score) {
        if (score >= 70) {
            return {
                label: 'Likely Authentic',
                class: 'authentic',
                icon: 'fas fa-shield-check',
                confidence: 'high'
            };
        } else if (score >= 40) {
            return {
                label: 'Suspicious Activity',
                class: 'suspicious',
                icon: 'fas fa-exclamation-triangle',
                confidence: 'medium'
            };
        } else {
            return {
                label: 'Likely Fake',
                class: 'fake',
                icon: 'fas fa-times-circle',
                confidence: 'high'
            };
        }
    }

    generateRecommendations(score, factors) {
        const recommendations = [];

        if (score < 70) {
            recommendations.push({
                text: 'Verify account through official platform verification',
                icon: 'fas fa-check-circle'
            });
            
            recommendations.push({
                text: 'Check for consistent posting history and engagement',
                icon: 'fas fa-chart-line'
            });
        }

        if (factors.some(f => f.name === 'Username Pattern' && f.status === 'negative')) {
            recommendations.push({
                text: 'Be cautious of accounts with random username patterns',
                icon: 'fas fa-user-shield'
            });
        }

        if (score >= 70) {
            recommendations.push({
                text: 'Account shows authentic characteristics',
                icon: 'fas fa-thumbs-up'
            });
        } else {
            recommendations.push({
                text: 'Consider additional verification before trusting',
                icon: 'fas fa-search'
            });
        }

        return recommendations;
    }

    displayResult(result) {
        this.hideLoading();
        
        // Update result header
        const resultIcon = document.getElementById('resultIcon');
        const resultTitle = document.getElementById('resultTitle');
        const confidenceScore = document.getElementById('confidenceScore');

        resultIcon.className = `result-icon ${result.status.class}`;
        resultIcon.innerHTML = `<i class="${result.status.icon}"></i>`;
        
        resultTitle.textContent = result.status.label;
        
        confidenceScore.className = `confidence-score ${result.status.confidence}`;
        confidenceScore.textContent = `${result.score}% Confidence`;

        // Update factors
        this.displayFactors(result.factors);
        
        // Update recommendations
        this.displayRecommendations(result.recommendations);
        
        this.resultContainer.style.display = 'block';
        this.resultContainer.scrollIntoView({ behavior: 'smooth' });
    }

    displayFactors(factors) {
        const factorsGrid = document.getElementById('factorsGrid');
        factorsGrid.innerHTML = '';

        factors.forEach(factor => {
            const factorElement = document.createElement('div');
            factorElement.className = `factor-item ${factor.status}`;
            factorElement.innerHTML = `
                <i class="factor-icon ${factor.status} ${factor.icon}"></i>
                <div>
                    <strong>${factor.name}</strong>
                    <div style="font-size: 0.9rem; color: #666; margin-top: 2px;">
                        ${factor.description}
                    </div>
                </div>
            `;
            factorsGrid.appendChild(factorElement);
        });
    }

    displayRecommendations(recommendations) {
        const recommendationsList = document.getElementById('recommendationsList');
        recommendationsList.innerHTML = '';

        recommendations.forEach(rec => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <i class="${rec.icon}"></i>
                <span>${rec.text}</span>
            `;
            recommendationsList.appendChild(listItem);
        });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the detector when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FakeAccountDetector();
});