// ============================================
// MODERN COFFEE QUIZ
// Student: KHAN RAMIMUR RAHMAN | ID: 25224534
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Add welcome message only on index page
    if (window.location.pathname.endsWith('index.html') || 
        window.location.pathname === '/' || 
        window.location.pathname.endsWith('/')) {
        
        // Add welcome message
        const welcomeMsg = document.createElement('div');
        welcomeMsg.id = 'welcome-message';
        welcomeMsg.innerHTML = `
            <div style="
                background: linear-gradient(135deg, #8b4513, #a0522d);
                color: white;
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
                text-align: center;
                box-shadow: 0 5px 20px rgba(139, 69, 19, 0.3);
                border-left: 5px solid #d4a574;
            ">
                <h2 style="margin: 0; font-size: 24px;">
                    <span style="color: #ffd700;">☕</span> 
                    Welcome to Ember Café 
                    <span style="color: #ffd700;">☕</span>
                </h2>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">
                    Experience the art of perfect coffee in every cup
                </p>
            </div>
        `;
        
        // Insert at top of content
        const contentDiv = document.querySelector('.content');
        if (contentDiv) {
            contentDiv.insertBefore(welcomeMsg, contentDiv.firstChild);
        }
        
        // Add coffee quiz button
        addCoffeeQuiz();
        
        // Add template link
        addTemplateLink();
    }
});

// COFFEE QUIZ FUNCTION
function addCoffeeQuiz() {
    // Create quiz container
    const quizContainer = document.createElement('div');
    quizContainer.id = 'quiz-container';
    quizContainer.style.cssText = `
        text-align: center;
        margin: 30px 0;
        padding: 20px;
        background: linear-gradient(135deg, #fffaf3, #f8f5f0);
        border-radius: 15px;
        border: 2px solid #e0d6c9;
    `;
    
    quizContainer.innerHTML = `
        <h3 style="color: #8b4513; margin-bottom: 15px;">
            <span style="color: #d4a574;">☕</span> 
            Discover Your Perfect Brew 
            <span style="color: #d4a574;">☕</span>
        </h3>
        <p style="color: #666; margin-bottom: 20px;">
            Take our 30-second quiz to find your ideal coffee match
        </p>
        <button id="start-quiz-btn" style="
            background: linear-gradient(135deg, #8b4513, #a0522d);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 15px 40px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        ">
            <span style="font-size: 20px;">🎯</span>
            Start Coffee Quiz
        </button>
        <div id="quiz-modal" style="
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            justify-content: center;
            align-items: center;
        ">
            <div id="quiz-content" style="
                background: white;
                padding: 40px;
                border-radius: 20px;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 20px 50px rgba(0,0,0,0.3);
            ">
                <div id="quiz-questions"></div>
                <div id="quiz-results" style="display: none;"></div>
            </div>
        </div>
    `;
    
    // Insert before featured section
    const featuredSection = document.querySelector('.featured');
    if (featuredSection) {
        featuredSection.parentNode.insertBefore(quizContainer, featuredSection);
    }
    
    // Add event listener
    document.getElementById('start-quiz-btn').addEventListener('click', startCoffeeQuiz);
}

// TEMPLATE LINK FUNCTION
function addTemplateLink() {
    const templateDiv = document.createElement('div');
    templateDiv.style.cssText = `
        text-align: center;
        margin: 20px 0;
        padding: 15px;
        background: #f8f5f0;
        border-radius: 10px;
        border: 2px dashed #d4a574;
    `;
    
    templateDiv.innerHTML = `
        <p style="color: #8b4513; margin: 0; font-weight: 500;">
            <span style="color: #a0522d;">📋</span> 
            Original Template Reference: 
            <a href="https://freewebsitetemplates.com/preview/icecreamwebsitetemplate/index.html" 
               target="_blank"
               style="
                    color: #8b4513;
                    text-decoration: none;
                    font-weight: 600;
                    border-bottom: 2px solid #d4a574;
                    padding: 0 5px;
                    transition: all 0.3s;
               "
               onmouseover="this.style.color='#a0522d';this.style.borderBottomColor='#8b4513';"
               onmouseout="this.style.color='#8b4513';this.style.borderBottomColor='#d4a574';">
                View Original Ice Cream Template
            </a>
            <span style="color: #a0522d;">📋</span>
        </p>
        <p style="color: #666; font-size: 14px; margin: 5px 0 0 0;">
            (Compare with my coffee shop adaptation)
        </p>
    `;
    
    // Insert after welcome message
    const welcomeMsg = document.getElementById('welcome-message');
    if (welcomeMsg) {
        welcomeMsg.parentNode.insertBefore(templateDiv, welcomeMsg.nextSibling);
    }
}

// QUIZ FUNCTIONS
let currentQuestion = 0;
const quizQuestions = [
    {
        question: "What's your preferred coffee strength?",
        options: [
            { text: "Light & delicate", value: "light" },
            { text: "Medium & balanced", value: "medium" },
            { text: "Strong & bold", value: "strong" }
        ]
    },
    {
        question: "When do you enjoy coffee most?",
        options: [
            { text: "Morning kickstart", value: "morning" },
            { text: "Afternoon break", value: "afternoon" },
            { text: "Evening relaxation", value: "evening" }
        ]
    },
    {
        question: "How many cups do you drink daily?",
        options: [
            { text: "1-2 cups", value: "light" },
            { text: "3-4 cups", value: "moderate" },
            { text: "5+ cups", value: "heavy" }
        ]
    }
];

const brewProfiles = {
    light_morning_light: {
        name: "Morning Mist",
        description: "You appreciate subtle flavors and gentle starts. Perfect for quiet mornings.",
        recommendation: "Try our Ethiopian Yirgacheffe - floral notes with delicate acidity.",
        color: "#d4a574"
    },
    medium_afternoon_moderate: {
        name: "Balanced Brewer",
        description: "You seek harmony in your coffee experience. A true coffee connoisseur.",
        recommendation: "Our Colombian Supremo offers perfect balance and chocolate notes.",
        color: "#8b4513"
    },
    strong_evening_heavy: {
        name: "Dark Roast Devotee",
        description: "You crave intensity and rich flavors. Coffee is your passion.",
        recommendation: "Sumatra Mandheling Dark Roast - bold, earthy, and full-bodied.",
        color: "#2c1810"
    }
};

let userAnswers = [];

function startCoffeeQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    showQuestion(currentQuestion);
    document.getElementById('quiz-modal').style.display = 'flex';
}

function showQuestion(index) {
    const quizDiv = document.getElementById('quiz-questions');
    const question = quizQuestions[index];
    
    quizDiv.innerHTML = `
        <h3 style="color: #8b4513; margin-bottom: 25px; font-size: 22px;">
            Question ${index + 1} of ${quizQuestions.length}
        </h3>
        <h4 style="color: #333; margin-bottom: 30px; font-size: 20px;">
            ${question.question}
        </h4>
        <div id="quiz-options" style="display: flex; flex-direction: column; gap: 15px;">
            ${question.options.map((option, i) => `
                <button onclick="selectAnswer('${option.value}')" style="
                    background: white;
                    color: #333;
                    border: 2px solid #e0d6c9;
                    border-radius: 10px;
                    padding: 15px;
                    font-size: 16px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-align: left;
                " onmouseover="this.style.borderColor='#d4a574';this.style.transform='translateX(5px)';"
                onmouseout="this.style.borderColor='#e0d6c9';this.style.transform='translateX(0)';">
                    ${option.text}
                </button>
            `).join('')}
        </div>
        <div style="margin-top: 30px; color: #666; font-size: 14px;">
            <span style="color: #d4a574;">☕</span>
            Click your preference to continue
            <span style="color: #d4a574;">☕</span>
        </div>
    `;
    
    document.getElementById('quiz-results').style.display = 'none';
}

function selectAnswer(value) {
    userAnswers.push(value);
    
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        showResults();
    }
}

function showResults() {
    const profileKey = userAnswers.join('_');
    const profile = brewProfiles[profileKey] || brewProfiles['medium_afternoon_moderate'];
    
    document.getElementById('quiz-questions').style.display = 'none';
    const resultsDiv = document.getElementById('quiz-results');
    resultsDiv.style.display = 'block';
    
    resultsDiv.innerHTML = `
        <div style="text-align: center;">
            <div style="
                background: ${profile.color};
                color: white;
                padding: 10px 20px;
                border-radius: 20px;
                display: inline-block;
                margin-bottom: 20px;
                font-size: 18px;
                font-weight: 600;
            ">
                Your Brew Profile
            </div>
            
            <h3 style="color: #8b4513; font-size: 28px; margin: 20px 0;">
                ${profile.name}
            </h3>
            
            <div style="
                background: #f8f5f0;
                padding: 25px;
                border-radius: 15px;
                margin: 25px 0;
                border-left: 4px solid ${profile.color};
            ">
                <p style="color: #333; font-size: 18px; line-height: 1.6; margin: 0;">
                    ${profile.description}
                </p>
            </div>
            
            <div style="
                background: #fffaf3;
                padding: 20px;
                border-radius: 12px;
                margin: 20px 0;
                border: 2px solid #e0d6c9;
            ">
                <h4 style="color: #a0522d; margin-bottom: 15px;">
                    <span style="color: ${profile.color};">✨</span>
                    Our Recommendation
                    <span style="color: ${profile.color};">✨</span>
                </h4>
                <p style="color: #666; font-size: 16px; margin: 0;">
                    ${profile.recommendation}
                </p>
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center; margin-top: 30px;">
                <button onclick="startCoffeeQuiz()" style="
                    background: #8b4513;
                    color: white;
                    border: none;
                    border-radius: 25px;
                    padding: 12px 25px;
                    cursor: pointer;
                    transition: all 0.3s;
                " onmouseover="this.style.transform='translateY(-2px)';"
                onmouseout="this.style.transform='translateY(0)';">
                    Retake Quiz
                </button>
                
                <button onclick="closeQuiz()" style="
                    background: white;
                    color: #8b4513;
                    border: 2px solid #8b4513;
                    border-radius: 25px;
                    padding: 12px 25px;
                    cursor: pointer;
                    transition: all 0.3s;
                " onmouseover="this.style.background='#f8f5f0';"
                onmouseout="this.style.background='white';">
                    Close
                </button>
            </div>
        </div>
    `;
}

function closeQuiz() {
    document.getElementById('quiz-modal').style.display = 'none';
}

// Make functions globally available
window.startCoffeeQuiz = startCoffeeQuiz;
window.selectAnswer = selectAnswer;
window.closeQuiz = closeQuiz;