// Main application logic
let currentTopic = null;
let currentLang = 'python';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    setupTopicCards();
    setupLanguageSelector();
    setupCodeTabs();
    setupNavigation();
    setupCanvasResize();
});

// Setup canvas resize handler
function setupCanvasResize() {
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (currentTopic) {
                updateVisualization(currentTopic);
            }
        }, 250);
    });
}

// Setup topic card click handlers
function setupTopicCards() {
    const topicCards = document.querySelectorAll('.topic-card');
    topicCards.forEach(card => {
        card.addEventListener('click', () => {
            const topic = card.getAttribute('data-topic');
            showTopic(topic);
        });
    });
}

// Setup language selector
function setupLanguageSelector() {
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            currentLang = e.target.value;
            if (currentTopic) {
                updateCodeDisplay(currentTopic, currentLang);
            }
        });
    }
}

// Setup code tabs
function setupCodeTabs() {
    const codeTabs = document.querySelectorAll('.code-tab');
    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            codeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            // Update language and code display
            currentLang = tab.getAttribute('data-lang');
            if (currentTopic) {
                updateCodeDisplay(currentTopic, currentLang);
            }
        });
    });
}

// Setup navigation links
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            if (target === '#home') {
                showHome();
            }
        });
    });
}

// Show home section
function showHome() {
    document.getElementById('home').classList.add('active');
    document.getElementById('topic-content').classList.remove('active');
    currentTopic = null;
}

// Show topic content
function showTopic(topic) {
    currentTopic = topic;
    document.getElementById('home').classList.remove('active');
    document.getElementById('topic-content').classList.add('active');
    
    // Update topic header
    const topicData = dataStructures[topic];
    if (topicData) {
        const header = document.getElementById('topic-header');
        header.innerHTML = `
            <h2>${topicData.title}</h2>
            <p>${topicData.description}</p>
        `;
    }
    
    // Update explanation
    updateExplanation(topic);
    
    // Update code display first (faster)
    updateCodeDisplay(topic, currentLang);
    
    // Update visualization (may take a moment)
    updateVisualization(topic);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Update explanation panel
function updateExplanation(topic) {
    const explanationDiv = document.getElementById('explanation');
    const topicData = dataStructures[topic];
    
    if (topicData && topicData.explanation) {
        explanationDiv.innerHTML = `
            <h4>Overview</h4>
            <p>${topicData.explanation.overview || ''}</p>
            <h4>Key Concepts</h4>
            <ul>
                ${topicData.explanation.keyConcepts ? topicData.explanation.keyConcepts.map(concept => `<li>${concept}</li>`).join('') : ''}
            </ul>
            <h4>Time Complexity</h4>
            <ul>
                ${topicData.explanation.complexity ? Object.entries(topicData.explanation.complexity).map(([op, comp]) => `<li><strong>${op}:</strong> ${comp}</li>`).join('') : ''}
            </ul>
        `;
    }
}

// Update visualization
function updateVisualization(topic) {
    const canvas = document.getElementById('visualization-canvas');
    const controlsDiv = document.getElementById('controls');
    
    if (!canvas || !visualizations[topic]) {
        console.warn('Canvas or visualization not found for topic:', topic);
        return;
    }
    
    // Use requestAnimationFrame to ensure canvas is visible and has dimensions
    requestAnimationFrame(() => {
        // Set canvas dimensions based on its container
        const container = canvas.parentElement;
        let width = 600; // Default fallback
        let height = 400;
        
        if (container) {
            width = Math.max(container.offsetWidth - 40, 400);
        }
        
        // Set both CSS and actual canvas dimensions
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        canvas.width = width;
        canvas.height = height;
        
        // Initialize visualization
        try {
            visualizations[topic].init(canvas, controlsDiv);
        } catch (error) {
            console.error('Error initializing visualization:', error);
        }
    });
}

// Update code display
function updateCodeDisplay(topic, lang) {
    const codeDisplay = document.getElementById('code-display');
    const topicData = dataStructures[topic];
    
    if (topicData && topicData.code && topicData.code[lang]) {
        // Use textContent to preserve formatting
        codeDisplay.textContent = topicData.code[lang];
        // Ensure the code block is visible
        codeDisplay.style.display = 'block';
    } else {
        codeDisplay.textContent = `// Code example for ${lang} coming soon...`;
    }
}

