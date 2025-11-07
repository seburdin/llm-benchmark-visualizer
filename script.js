// Main application JavaScript
class LLMBenchmarkVisualizer {
    constructor() {
        this.currentCategory = '';
        this.selectedModels = new Set();
        this.comparisonChart = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderBenchmarkGrid();
        this.renderModelCheckboxes();
        this.populateComparisonBenchmarkSelect();
        this.setupGuideWizard();
        this.updateStats();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.scrollToSection(target);
            });
        });

        // Search and filters
        document.getElementById('search-input').addEventListener('input', 
            this.debounce(() => this.filterBenchmarks(), 300));
        
        document.getElementById('category-filter').addEventListener('change', 
            () => this.filterBenchmarks());
        
        document.getElementById('difficulty-filter').addEventListener('change', 
            () => this.filterBenchmarks());

        // Comparison controls
        document.getElementById('comparison-benchmark').addEventListener('change',
            () => this.updateComparisonChart());

        // Guide wizard
        document.querySelectorAll('.option-card').forEach(card => {
            card.addEventListener('click', () => this.selectCategory(card));
        });
    }

    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerHeight = 80;
            const top = section.offsetTop - headerHeight;
            window.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    }

    updateStats() {
        document.getElementById('model-count').textContent = Object.keys(modelPerformance).length;
        document.getElementById('benchmark-count').textContent = Object.keys(benchmarkData).length;
        
        // Calculate total metrics
        const totalMetrics = Object.values(benchmarkData).reduce((sum, benchmark) => {
            return sum + benchmark.whatItMeasures.length;
        }, 0);
        document.getElementById('metric-count').textContent = `${totalMetrics}+`;
    }

    renderBenchmarkGrid() {
        const grid = document.getElementById('benchmark-grid');
        grid.innerHTML = '';

        Object.entries(benchmarkData).forEach(([key, benchmark]) => {
            const card = this.createBenchmarkCard(key, benchmark);
            grid.appendChild(card);
        });
    }

    createBenchmarkCard(key, benchmark) {
        const card = document.createElement('div');
        card.className = 'benchmark-card fade-in';
        card.dataset.category = benchmark.category;
        card.dataset.difficulty = benchmark.difficulty;
        card.dataset.name = benchmark.name.toLowerCase();

        // Calculate average score for this benchmark
        const scores = Object.values(modelPerformance).map(model => model.scores[key]).filter(score => score);
        const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 'N/A';
        const maxScore = scores.length > 0 ? Math.max(...scores).toFixed(1) : 'N/A';

        card.innerHTML = `
            <div class="benchmark-header">
                <div>
                    <h3 class="benchmark-title">${benchmark.name}</h3>
                    <span class="benchmark-category">${benchmark.category}</span>
                </div>
            </div>
            <p class="benchmark-description">${benchmark.description}</p>
            
            <div class="benchmark-metrics">
                <div class="metric">
                    <div class="metric-value">${avgScore}${avgScore !== 'N/A' ? '%' : ''}</div>
                    <div class="metric-label">Avg Score</div>
                </div>
                <div class="metric">
                    <div class="metric-value">${maxScore}${maxScore !== 'N/A' ? '%' : ''}</div>
                    <div class="metric-label">Best Score</div>
                </div>
                <div class="metric">
                    <div class="metric-value">${benchmark.difficulty}</div>
                    <div class="metric-label">Difficulty</div>
                </div>
            </div>

            <div class="benchmark-details" style="margin-top: 1rem;">
                <h4 style="font-size: 0.9rem; margin-bottom: 0.5rem; color: #2d3748;">What it measures:</h4>
                <ul style="font-size: 0.8rem; color: #4a5568; margin-left: 1rem;">
                    ${benchmark.whatItMeasures.map(measure => `<li>${measure}</li>`).join('')}
                </ul>
                
                <h4 style="font-size: 0.9rem; margin: 0.75rem 0 0.5rem; color: #2d3748;">Best for:</h4>
                <ul style="font-size: 0.8rem; color: #4a5568; margin-left: 1rem;">
                    ${benchmark.bestFor.map(use => `<li>${use}</li>`).join('')}
                </ul>
            </div>

            <div class="benchmark-tags">
                ${benchmark.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        `;

        card.addEventListener('click', () => this.showBenchmarkDetails(key, benchmark));
        return card;
    }

    showBenchmarkDetails(key, benchmark) {
        // Create modal or detailed view
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${benchmark.name}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="benchmark-detail-section">
                        <h3>Description</h3>
                        <p>${benchmark.description}</p>
                    </div>
                    
                    <div class="benchmark-detail-section">
                        <h3>What it measures</h3>
                        <ul>
                            ${benchmark.whatItMeasures.map(measure => `<li>${measure}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="benchmark-detail-section">
                        <h3>Best for</h3>
                        <ul>
                            ${benchmark.bestFor.map(use => `<li>${use}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="benchmark-detail-section">
                        <h3>Limitations</h3>
                        <ul>
                            ${benchmark.limitations.map(limit => `<li>${limit}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="benchmark-detail-section">
                        <h3>Model Performance</h3>
                        <div class="performance-table">
                            ${this.createPerformanceTable(key)}
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-close')) {
                document.body.removeChild(modal);
            }
        });

        // Add modal styles dynamically
        if (!document.getElementById('modal-styles')) {
            const style = document.createElement('style');
            style.id = 'modal-styles';
            style.textContent = `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10000;
                }
                
                .modal-content {
                    background: white;
                    border-radius: 12px;
                    max-width: 800px;
                    max-height: 90vh;
                    overflow-y: auto;
                    margin: 20px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                }
                
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1.5rem;
                    border-bottom: 1px solid #e2e8f0;
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #4a5568;
                }
                
                .modal-body {
                    padding: 1.5rem;
                }
                
                .benchmark-detail-section {
                    margin-bottom: 1.5rem;
                }
                
                .benchmark-detail-section h3 {
                    color: #2d3748;
                    margin-bottom: 0.5rem;
                    font-size: 1.125rem;
                }
                
                .benchmark-detail-section ul {
                    margin-left: 1rem;
                    color: #4a5568;
                }
                
                .performance-table {
                    overflow-x: auto;
                }
            `;
            document.head.appendChild(style);
        }
    }

    createPerformanceTable(benchmarkKey) {
        const sortedModels = Object.entries(modelPerformance)
            .filter(([_, model]) => model.scores[benchmarkKey] !== undefined)
            .sort(([_, a], [__, b]) => b.scores[benchmarkKey] - a.scores[benchmarkKey]);

        return `
            <table class="results-table">
                <thead>
                    <tr>
                        <th>Model</th>
                        <th>Organization</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedModels.map(([key, model]) => `
                        <tr>
                            <td>${model.name}</td>
                            <td>${model.organization}</td>
                            <td>${model.scores[benchmarkKey]}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    filterBenchmarks() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const categoryFilter = document.getElementById('category-filter').value;
        const difficultyFilter = document.getElementById('difficulty-filter').value;

        const cards = document.querySelectorAll('.benchmark-card');
        cards.forEach(card => {
            const matchesSearch = card.dataset.name.includes(searchTerm) || 
                                card.textContent.toLowerCase().includes(searchTerm);
            const matchesCategory = !categoryFilter || card.dataset.category === categoryFilter;
            const matchesDifficulty = !difficultyFilter || card.dataset.difficulty === difficultyFilter;

            if (matchesSearch && matchesCategory && matchesDifficulty) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    }

    renderModelCheckboxes() {
        const container = document.getElementById('model-checkboxes');
        container.innerHTML = '';

        Object.entries(modelPerformance).forEach(([key, model]) => {
            const checkbox = document.createElement('div');
            checkbox.className = 'model-checkbox';
            checkbox.innerHTML = `
                <input type="checkbox" id="model-${key}" value="${key}">
                <label for="model-${key}">${model.name}</label>
            `;

            const input = checkbox.querySelector('input');
            input.addEventListener('change', () => {
                if (input.checked) {
                    this.selectedModels.add(key);
                } else {
                    this.selectedModels.delete(key);
                }
                this.updateComparisonChart();
            });

            container.appendChild(checkbox);
        });
    }

    populateComparisonBenchmarkSelect() {
        const select = document.getElementById('comparison-benchmark');
        select.innerHTML = '<option value="">Select a benchmark</option>';

        Object.entries(benchmarkData).forEach(([key, benchmark]) => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = benchmark.name;
            select.appendChild(option);
        });
    }

    updateComparisonChart() {
        const benchmarkKey = document.getElementById('comparison-benchmark').value;
        if (!benchmarkKey || this.selectedModels.size === 0) {
            this.clearChart();
            return;
        }

        const ctx = document.getElementById('comparison-chart').getContext('2d');

        // Prepare data
        const labels = Array.from(this.selectedModels).map(key => modelPerformance[key].name);
        const data = Array.from(this.selectedModels).map(key => 
            modelPerformance[key].scores[benchmarkKey] || 0
        );

        // Destroy existing chart
        if (this.comparisonChart) {
            this.comparisonChart.destroy();
        }

        // Create new chart
        this.comparisonChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: benchmarkData[benchmarkKey].name,
                    data: data,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: `${benchmarkData[benchmarkKey].name} Performance Comparison`
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Score (%)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Models'
                        }
                    }
                }
            }
        });

        this.updateDetailedResults(benchmarkKey);
    }

    updateDetailedResults(benchmarkKey) {
        const container = document.getElementById('detailed-results');
        if (!benchmarkKey || this.selectedModels.size === 0) {
            container.innerHTML = '';
            return;
        }

        const sortedModels = Array.from(this.selectedModels)
            .map(key => ({ key, ...modelPerformance[key] }))
            .sort((a, b) => (b.scores[benchmarkKey] || 0) - (a.scores[benchmarkKey] || 0));

        container.innerHTML = `
            <h3 style="padding: 1rem; margin: 0; background: #f7fafc; font-size: 1.125rem;">
                Detailed Results: ${benchmarkData[benchmarkKey].name}
            </h3>
            <table class="results-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Model</th>
                        <th>Organization</th>
                        <th>Score</th>
                        <th>Parameters</th>
                        <th>Release Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedModels.map((model, index) => `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${model.name}</td>
                            <td>${model.organization}</td>
                            <td>${model.scores[benchmarkKey] || 'N/A'}${model.scores[benchmarkKey] ? '%' : ''}</td>
                            <td>${model.parameters}</td>
                            <td>${model.releaseDate}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    clearChart() {
        if (this.comparisonChart) {
            this.comparisonChart.destroy();
            this.comparisonChart = null;
        }
        document.getElementById('detailed-results').innerHTML = '';
    }

    setupGuideWizard() {
        document.querySelectorAll('.option-card').forEach(card => {
            card.addEventListener('click', () => {
                // Remove previous selections
                document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
                
                // Add selection to clicked card
                card.classList.add('selected');
                
                // Get category and show recommendations
                const category = card.dataset.category;
                this.showRecommendations(category);
            });
        });
    }

    showRecommendations(category) {
        const recommendationsDiv = document.getElementById('recommendations');
        const benchmarkContainer = document.getElementById('recommended-benchmarks');
        
        if (benchmarkRecommendations[category]) {
            const rec = benchmarkRecommendations[category];
            
            benchmarkContainer.innerHTML = `
                <p style="margin-bottom: 1rem; color: #4a5568;">${rec.description}</p>
                
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: #2d3748; margin-bottom: 0.5rem;">Primary Recommendations:</h4>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${rec.primary.map(benchmarkKey => `
                            <span class="tag" style="background: #667eea; color: white; cursor: pointer;" 
                                  onclick="document.getElementById('${benchmarkKey.toLowerCase()}').scrollIntoView({behavior: 'smooth'})">
                                ${benchmarkData[benchmarkKey].name}
                            </span>
                        `).join('')}
                    </div>
                </div>
                
                <div>
                    <h4 style="color: #2d3748; margin-bottom: 0.5rem;">Secondary Options:</h4>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${rec.secondary.map(benchmarkKey => `
                            <span class="tag" style="cursor: pointer;" 
                                  onclick="document.getElementById('${benchmarkKey.toLowerCase()}').scrollIntoView({behavior: 'smooth'})">
                                ${benchmarkData[benchmarkKey].name}
                            </span>
                        `).join('')}
                    </div>
                </div>
                
                <div style="margin-top: 1rem; padding: 1rem; background: #e6fffa; border-radius: 8px; border-left: 4px solid #38b2ac;">
                    <p style="color: #234e52; margin: 0;">
                        <strong>💡 Tip:</strong> Click on any benchmark name above to view detailed information in the benchmarks section below.
                    </p>
                </div>
            `;
            
            recommendationsDiv.style.display = 'block';
        }
    }

    selectCategory(card) {
        this.currentCategory = card.dataset.category;
        
        // Update visual selection
        document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        // Show recommendations
        this.showRecommendations(this.currentCategory);
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Global functions for button clicks
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = 80;
        const top = section.offsetTop - headerHeight;
        window.scrollTo({
            top: top,
            behavior: 'smooth'
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LLMBenchmarkVisualizer();
});

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = e.target.getAttribute('href').substring(1);
        scrollToSection(target);
    }
});
