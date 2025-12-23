// Tutor Quiz Engine - App Logic

// Mock quiz data
const quizData = {
  'ml-basics': {
    title: 'Machine Learning Basics',
    questions: [
      {
        id: 1,
        text: 'What is the primary goal of supervised learning?',
        options: [
          'To find hidden patterns in unlabeled data',
          'To learn a mapping from inputs to outputs using labeled examples',
          'To maximize a reward signal through trial and error',
          'To reduce the dimensionality of the data'
        ],
        correct: 1,
        difficulty: 'Medium',
        explanation: 'Supervised learning uses labeled training data to learn a function that maps inputs to outputs. The "supervision" comes from the labels that tell the model what the correct output should be for each input.'
      },
      {
        id: 2,
        text: 'Which of the following is an example of unsupervised learning?',
        options: [
          'Email spam classification',
          'Customer segmentation using clustering',
          'House price prediction',
          'Image classification'
        ],
        correct: 1,
        difficulty: 'Easy',
        explanation: 'Customer segmentation using clustering is unsupervised because it groups similar customers together without predefined labels. The algorithm discovers the structure in the data on its own.'
      },
      {
        id: 3,
        text: 'What does "overfitting" mean in machine learning?',
        options: [
          'The model is too simple to capture the underlying pattern',
          'The model performs well on training data but poorly on new data',
          'The model takes too long to train',
          'The model has too few parameters'
        ],
        correct: 1,
        difficulty: 'Medium',
        explanation: 'Overfitting occurs when a model learns the training data too well, including its noise and outliers. This causes it to perform poorly on new, unseen data because it has essentially "memorized" rather than "learned."'
      },
      {
        id: 4,
        text: 'What is a "feature" in machine learning?',
        options: [
          'The output variable we want to predict',
          'An individual measurable property used as input to a model',
          'The accuracy score of a model',
          'A type of neural network layer'
        ],
        correct: 1,
        difficulty: 'Easy',
        explanation: 'Features are the input variables or attributes that the model uses to make predictions. For example, in house price prediction, features might include square footage, number of bedrooms, and location.'
      },
      {
        id: 5,
        text: 'Which technique helps prevent overfitting?',
        options: [
          'Using more complex models',
          'Training for more epochs',
          'Regularization',
          'Removing validation data'
        ],
        correct: 2,
        difficulty: 'Medium',
        explanation: 'Regularization adds a penalty term to the loss function that discourages overly complex models. Common techniques include L1 (Lasso) and L2 (Ridge) regularization, which help the model generalize better to new data.'
      }
    ]
  },
  'neural-networks': {
    title: 'Neural Networks',
    questions: [
      {
        id: 1,
        text: 'What is an activation function in a neural network?',
        options: [
          'A function that initializes the weights',
          'A non-linear function applied to the output of each neuron',
          'A function that measures the loss',
          'A function that optimizes the learning rate'
        ],
        correct: 1,
        difficulty: 'Medium',
        explanation: 'Activation functions introduce non-linearity into the network, allowing it to learn complex patterns. Without activation functions, a neural network would just be a linear model regardless of how many layers it has.'
      }
    ]
  },
  'python': {
    title: 'Python Fundamentals',
    questions: [
      {
        id: 1,
        text: 'What is a list comprehension in Python?',
        options: [
          'A way to understand lists better',
          'A concise way to create lists using a single line of code',
          'A method to sort lists',
          'A type of loop that only works with lists'
        ],
        correct: 1,
        difficulty: 'Easy',
        explanation: 'List comprehensions provide a concise way to create lists. The syntax [expr for item in iterable] is more readable and often faster than using a traditional for loop to build a list.'
      }
    ]
  }
};

// App state
let state = {
  currentTopic: 'ml-basics',
  currentQuestionIndex: 0,
  selectedOption: null,
  answered: false,
  correct: 0,
  total: 0,
  streak: 0,
  mode: 'quiz' // 'quiz' or 'study'
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  loadQuestion();
  setupEventListeners();
  loadProgress();
});

function setupEventListeners() {
  // Topic selection
  document.querySelectorAll('.sidebar-item[data-topic]').forEach(item => {
    item.addEventListener('click', () => {
      const topic = item.dataset.topic;
      selectTopic(topic);
    });
  });

  // Mode toggle
  document.getElementById('mode-toggle').addEventListener('click', toggleMode);

  // Enter key for tutor input
  document.getElementById('tutor-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendTutorMessage();
    }
  });
}

function selectTopic(topic) {
  state.currentTopic = topic;
  state.currentQuestionIndex = 0;
  state.selectedOption = null;
  state.answered = false;

  // Update UI
  document.querySelectorAll('.sidebar-item[data-topic]').forEach(item => {
    item.classList.toggle('active', item.dataset.topic === topic);
  });

  document.querySelector('.header-left h1').textContent = quizData[topic].title;
  loadQuestion();
}

function loadQuestion() {
  const questions = quizData[state.currentTopic].questions;
  const question = questions[state.currentQuestionIndex];

  state.selectedOption = null;
  state.answered = false;

  // Update question number
  document.getElementById('q-num').textContent = state.currentQuestionIndex + 1;
  document.getElementById('q-total').textContent = questions.length;
  document.getElementById('q-difficulty').textContent = question.difficulty;
  document.getElementById('question-text').textContent = question.text;

  // Render options
  const optionsContainer = document.getElementById('options');
  const letters = ['A', 'B', 'C', 'D'];

  optionsContainer.innerHTML = question.options.map((option, index) => `
    <div class="option" data-index="${index}" onclick="selectOption(${index})">
      <span class="option-letter">${letters[index]}</span>
      <span class="option-text">${option}</span>
    </div>
  `).join('');

  // Hide feedback
  document.getElementById('feedback-card').style.display = 'none';
  document.getElementById('question-card').classList.remove('answered');
}

function selectOption(index) {
  if (state.answered) return;

  state.selectedOption = index;

  // Update UI
  document.querySelectorAll('.option').forEach((opt, i) => {
    opt.classList.toggle('selected', i === index);
  });

  // Auto-submit after selection with small delay
  setTimeout(() => checkAnswer(), 300);
}

function checkAnswer() {
  if (state.answered || state.selectedOption === null) return;

  state.answered = true;
  state.total++;

  const questions = quizData[state.currentTopic].questions;
  const question = questions[state.currentQuestionIndex];
  const isCorrect = state.selectedOption === question.correct;

  if (isCorrect) {
    state.correct++;
    state.streak++;
  } else {
    state.streak = 0;
  }

  // Update options UI
  document.querySelectorAll('.option').forEach((opt, i) => {
    if (i === question.correct) {
      opt.classList.add('correct');
    } else if (i === state.selectedOption && !isCorrect) {
      opt.classList.add('incorrect');
    }
  });

  // Show feedback with typing animation
  showFeedback(isCorrect, question.explanation);
  updateProgress();
  saveProgress();
}

function showFeedback(isCorrect, explanation) {
  const feedbackCard = document.getElementById('feedback-card');
  const feedbackIcon = document.getElementById('feedback-icon');
  const feedbackTitle = document.getElementById('feedback-title');
  const feedbackExplanation = document.getElementById('feedback-explanation');

  feedbackCard.className = `feedback-card ${isCorrect ? 'correct' : 'incorrect'}`;
  feedbackIcon.textContent = isCorrect ? '✓' : '✗';
  feedbackTitle.textContent = isCorrect ? 'Correct!' : 'Not quite right';

  // Simulate typing
  feedbackExplanation.textContent = '';
  feedbackCard.style.display = 'block';

  typeText(feedbackExplanation, explanation, 15);
}

function typeText(element, text, speed) {
  let index = 0;
  const interval = setInterval(() => {
    if (index < text.length) {
      element.textContent += text[index];
      index++;
    } else {
      clearInterval(interval);
    }
  }, speed);
}

function nextQuestion() {
  const questions = quizData[state.currentTopic].questions;

  if (state.currentQuestionIndex < questions.length - 1) {
    state.currentQuestionIndex++;
    loadQuestion();
  } else {
    // Quiz complete - restart or show completion
    showCompletion();
  }
}

function showCompletion() {
  const questionCard = document.getElementById('question-card');
  const feedbackCard = document.getElementById('feedback-card');

  feedbackCard.style.display = 'none';

  questionCard.innerHTML = `
    <div class="completion-message">
      <div class="completion-icon">🎉</div>
      <h2>Quiz Complete!</h2>
      <p class="text-secondary">You scored ${state.correct} out of ${state.total}</p>
      <div class="completion-actions">
        <button class="btn btn-primary" onclick="restartQuiz()">Try Again</button>
        <button class="btn btn-secondary" onclick="toggleMode()">Study Mode</button>
      </div>
    </div>
  `;
}

function restartQuiz() {
  state.currentQuestionIndex = 0;
  loadQuestion();
}

function toggleMode() {
  const modeIcon = document.getElementById('mode-icon');
  const modeText = document.getElementById('mode-text');
  const quizView = document.getElementById('quiz-view');
  const studyView = document.getElementById('study-view');

  if (state.mode === 'quiz') {
    state.mode = 'study';
    modeIcon.textContent = '📝';
    modeText.textContent = 'Quiz Mode';
    quizView.style.display = 'none';
    studyView.style.display = 'block';
  } else {
    state.mode = 'quiz';
    modeIcon.textContent = '💬';
    modeText.textContent = 'Study Mode';
    quizView.style.display = 'block';
    studyView.style.display = 'none';
  }
}

function sendTutorMessage() {
  const input = document.getElementById('tutor-input');
  const message = input.value.trim();

  if (!message) return;

  const chatMessages = document.getElementById('chat-messages');

  // Add user message
  chatMessages.innerHTML += `
    <div class="chat-message user">
      <div class="chat-avatar">You</div>
      <div class="chat-bubble">${escapeHtml(message)}</div>
    </div>
  `;

  input.value = '';

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate AI response
  setTimeout(() => {
    addTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = generateTutorResponse(message);

      chatMessages.innerHTML += `
        <div class="chat-message ai">
          <div class="chat-avatar">🤖</div>
          <div class="chat-bubble">${response}</div>
        </div>
      `;

      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1500);
  }, 500);
}

function addTypingIndicator() {
  const chatMessages = document.getElementById('chat-messages');
  chatMessages.innerHTML += `
    <div class="chat-message ai" id="typing-indicator">
      <div class="chat-avatar">🤖</div>
      <div class="chat-bubble">
        <div class="typing-indicator">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    </div>
  `;
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

function generateTutorResponse(message) {
  const lowerMsg = message.toLowerCase();

  // Simple response logic for demo
  if (lowerMsg.includes('supervised') || lowerMsg.includes('unsupervised')) {
    return "Great question! <strong>Supervised learning</strong> uses labeled data to train models - think of it like learning with a teacher who tells you the right answers. <strong>Unsupervised learning</strong> finds patterns in unlabeled data on its own, like grouping similar items together without being told the categories.";
  }

  if (lowerMsg.includes('overfit')) {
    return "Overfitting is when your model learns the training data <em>too well</em>, including the noise and random fluctuations. It's like memorizing answers for a specific test instead of understanding the concepts - you might ace that test but fail a different one on the same topic. Common solutions include regularization, cross-validation, and using more training data.";
  }

  if (lowerMsg.includes('neural') || lowerMsg.includes('network')) {
    return "Neural networks are computing systems inspired by biological brains. They consist of layers of interconnected nodes (neurons) that process information. The key components are: <br>• <strong>Input layer</strong>: receives the raw data<br>• <strong>Hidden layers</strong>: learn patterns and features<br>• <strong>Output layer</strong>: produces predictions<br><br>Each connection has a weight that gets adjusted during training.";
  }

  if (lowerMsg.includes('quiz') || lowerMsg.includes('test')) {
    return "Ready to test your knowledge? Click the 'Quiz Mode' button in the header to start a quiz, or I can explain any concept you're unsure about first!";
  }

  return "That's an interesting question about machine learning! The key concepts to understand are: the difference between supervised and unsupervised learning, how models learn from data through optimization, and how to evaluate model performance. What specific aspect would you like me to explain in more detail?";
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function updateProgress() {
  document.getElementById('correct-count').textContent = state.correct;
  document.getElementById('total-count').textContent = state.total;
  document.getElementById('streak-count').textContent = state.streak;

  const mastery = state.total > 0 ? Math.round((state.correct / state.total) * 100) : 0;
  document.getElementById('mastery-bar').style.width = `${mastery}%`;
  document.getElementById('mastery-percent').textContent = `${mastery}%`;
}

function saveProgress() {
  const progress = {
    correct: state.correct,
    total: state.total,
    streak: state.streak
  };
  localStorage.setItem('tutor-quiz-progress', JSON.stringify(progress));
}

function loadProgress() {
  const saved = localStorage.getItem('tutor-quiz-progress');
  if (saved) {
    const progress = JSON.parse(saved);
    state.correct = progress.correct;
    state.total = progress.total;
    state.streak = progress.streak;
    updateProgress();
  }
}

function resetProgress() {
  state.correct = 0;
  state.total = 0;
  state.streak = 0;
  state.currentQuestionIndex = 0;
  localStorage.removeItem('tutor-quiz-progress');
  updateProgress();
  loadQuestion();
}

function generateQuiz() {
  // Mock quiz generation - just switch to quiz view
  document.getElementById('upload-view').style.display = 'none';
  document.getElementById('quiz-view').style.display = 'block';
}
