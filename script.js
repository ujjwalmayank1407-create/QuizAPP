// Quiz Questions - 20 Basic HTML & CSS Questions
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<script>", "<style>", "<css>", "<link>"],
        correct: 1
    },
    {
        question: "What is the correct CSS syntax to change the background color?",
        options: [
            "background-color: white;",
            "bg-color: white;",
            "color-background: white;",
            "background: color white;"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the font of an element?",
        options: ["font-weight", "font-style", "font-family", "text-style"],
        correct: 2
    },
    {
        question: "How do you make text bold in HTML?",
        options: ["<b>", "<bold>", "<strong>", "Both A and C"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Creative Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 0
    },
    {
        question: "Which HTML attribute specifies an alternate text for an image?",
        options: ["title", "alt", "src", "longdesc"],
        correct: 1
    },
    {
        question: "How do you center align text in CSS?",
        options: [
            "text-align: center;",
            "align: center;",
            "center-text: true;",
            "text-center: yes;"
        ],
        correct: 0
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        correct: 2
    },
    {
        question: "What is the correct HTML for creating a hyperlink?",
        options: [
            '<a url="http://example.com">Link</a>',
            '<a href="http://example.com">Link</a>',
            '<link src="http://example.com">Link</link>',
            '<a name="http://example.com">Link</a>'
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used to display a horizontal line?",
        options: ["<line>", "<hr>", "<horizontal>", "<break>"],
        correct: 1
    },
    {
        question: "What is the correct way to comment in CSS?",
        options: [
            "// This is a comment",
            "# This is a comment",
            "/* This is a comment */",
            "-- This is a comment"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        correct: 2
    },
    {
        question: "What does the CSS 'display' property do?",
        options: [
            "Hides an element",
            "Shows or hides an element and defines how it's displayed",
            "Displays the element name",
            "Changes the element color"
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "font-color", "color", "txt-color"],
        correct: 2
    },
    {
        question: "What is the correct HTML tag for ordered lists?",
        options: ["<ul>", "<ol>", "<list>", "<dl>"],
        correct: 1
    },
    {
        question: "How do you create a link that opens in a new tab?",
        options: [
            '<a href="url" new>Link</a>',
            '<a href="url" target="_blank">Link</a>',
            '<a href="url" newtab>Link</a>',
            '<a href="url" blank>Link</a>'
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to set spacing outside an element?",
        options: ["padding", "margin", "spacing", "gap"],
        correct: 1
    },
    {
        question: "What is the correct HTML tag for creating a table?",
        options: ["<tbl>", "<table>", "<tab>", "<grid>"],
        correct: 1
    },
    {
        question: "Which CSS property controls the transparency of an element?",
        options: ["visibility", "opacity", "transparent", "alpha"],
        correct: 1
    }
];

// State Variables
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timeElapsed = 0;
let timerInterval = null;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const currentQElement = document.getElementById('current-q');
const scoreElement = document.getElementById('score');
const progressFill = document.getElementById('progress');
const timerElement = document.getElementById('timer');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Start Quiz
function startQuiz() {
    startScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('active');
        loadQuestion();
        startTimer();
    }, 500);
}

// Start Timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeElapsed++;
        const minutes = Math.floor(timeElapsed / 60);
        const seconds = timeElapsed % 60;
        timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Load Question
function loadQuestion() {
    const currentQuizData = quizData[currentQuestion];
    questionElement.textContent = currentQuizData.question;
    optionsElement.innerHTML = '';
    
    currentQuizData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsElement.appendChild(optionElement);
    });
    
    updateQuizInfo();
}

// Select Option
function selectOption(selectedIndex) {
    const options = document.querySelectorAll('.option');
    const currentQuizData = quizData[currentQuestion];
    
    options.forEach(option => {
        option.classList.add('disabled');
        option.style.pointerEvents = 'none';
    });
    
    if (selectedIndex === currentQuizData.correct) {
        options[selectedIndex].classList.add('correct');
        score++;
        correctAnswers++;
        createParticles(options[selectedIndex], '#00ff88');
    } else {
        options[selectedIndex].classList.add('wrong');
        options[currentQuizData.correct].classList.add('correct');
        wrongAnswers++;
        createParticles(options[selectedIndex], '#ff6b7a');
    }
    
    nextBtn.style.display = 'flex';
    nextBtn.style.animation = 'fadeInUp 0.5s ease';
    animateScore();
    
    // Scroll to next button smoothly
    setTimeout(() => {
        nextBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
}

// Animate Score
function animateScore() {
    const currentScore = parseInt(scoreElement.textContent);
    const targetScore = score;
    
    if (currentScore < targetScore) {
        let current = currentScore;
        const interval = setInterval(() => {
            current++;
            scoreElement.textContent = current;
            if (current >= targetScore) {
                clearInterval(interval);
            }
        }, 100);
    }
}

// Create Particle Effect
function createParticles(element, color) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 4;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateParticle(particle, vx, vy);
    }
}

function animateParticle(particle, vx, vy) {
    let x = 0;
    let y = 0;
    let opacity = 1;
    
    const animate = () => {
        x += vx;
        y += vy;
        opacity -= 0.03;
        
        particle.style.transform = `translate(${x}px, ${y}px)`;
        particle.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    animate();
}

// Next Question
function nextQuestion() {
    currentQuestion++;
    nextBtn.style.display = 'none';
    
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Update Quiz Info
function updateQuizInfo() {
    currentQElement.textContent = currentQuestion + 1;
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
}

// Show Results
function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    setTimeout(() => {
        resultScreen.classList.add('active');
        animateFinalScore();
        document.getElementById('correct-answers').textContent = correctAnswers;
        document.getElementById('wrong-answers').textContent = wrongAnswers;
        
        const accuracy = Math.round((correctAnswers / quizData.length) * 100);
        document.getElementById('accuracy').textContent = `${accuracy}%`;
        animateProgressRing(accuracy);
        
        const resultMessage = document.getElementById('result-message');
        if (score === quizData.length) {
            resultMessage.innerHTML = "🎉 Perfect Score! You're a Web Development Master! 🎉";
        } else if (score >= quizData.length * 0.8) {
            resultMessage.innerHTML = "🌟 Excellent Work! You really know your stuff! 🌟";
        } else if (score >= quizData.length * 0.6) {
            resultMessage.innerHTML = "👍 Good Job! Keep practicing to improve! 👍";
        } else if (score >= quizData.length * 0.4) {
            resultMessage.innerHTML = "💪 Not bad! Keep learning and you'll get better! 💪";
        } else {
            resultMessage.innerHTML = "📚 Keep studying! Practice makes perfect! 📚";
        }
    }, 500);
}

// Animate Final Score
function animateFinalScore() {
    const finalScoreElement = document.getElementById('final-score');
    let current = 0;
    const target = score;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        finalScoreElement.textContent = Math.floor(current);
    }, stepDuration);
}

// Animate Progress Ring
function animateProgressRing(percentage) {
    const ring = document.getElementById('score-ring-progress');
    const circumference = 2 * Math.PI * 85;
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        ring.style.strokeDashoffset = offset;
    }, 500);
}

// Restart Quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    timeElapsed = 0;
    clearInterval(timerInterval);
    
    resultScreen.classList.remove('active');
    setTimeout(() => {
        startScreen.classList.add('active');
        scoreElement.textContent = '0';
        progressFill.style.width = '0%';
        currentQElement.textContent = '1';
        timerElement.textContent = '00:00';
    }, 500);
}