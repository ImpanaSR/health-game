import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const App = () => {
  // Main app state
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, dengue, malaria, covid, hygiene
  const [userScore, setUserScore] = useState(0);
  const [badges, setBadges] = useState([]);
  const [completedMissions, setCompletedMissions] = useState([]);

  // Mission data
  const missions = [
    { id: 'dengue', name: 'Dengue Awareness', type: 'MCQ Quiz', points: 100 },
    { id: 'malaria', name: 'Malaria Awareness', type: 'Sorting Game', points: 150 },
    { id: 'covid', name: 'COVID-19 Awareness', type: 'Tap Game', points: 120 },
    { id: 'hygiene', name: 'Hygiene Challenge', type: 'Matching Game', points: 130 }
  ];

  // Complete mission handler
  const completeMission = (missionId, points) => {
    if (!completedMissions.includes(missionId)) {
      setUserScore(prev => prev + points);
      setCompletedMissions(prev => [...prev, missionId]);
      setBadges(prev => [...prev, missionId]);
    }
    setCurrentView('dashboard');
  };

  // Dengue Quiz Component
  const DengueQuiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const questions = [
      {
        question: "What is the primary vector for dengue transmission?",
        options: ["Anopheles mosquito", "Aedes aegypti mosquito", "Culex mosquito", "Housefly"],
        correct: 1
      },
      {
        question: "Which of these is NOT a symptom of dengue?",
        options: ["High fever", "Severe headache", "Muscle pain", "Hair loss"],
        correct: 3
      },
      {
        question: "How can dengue be prevented?",
        options: ["Vaccination only", "Eliminating stagnant water", "Taking antibiotics", "Wearing masks"],
        correct: 1
      }
    ];

    const handleAnswer = (selectedIndex) => {
      if (selectedIndex === questions[currentQuestion].correct) {
        setScore(score + 1);
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    };

    const finishQuiz = () => {
      const finalScore = Math.round((score / questions.length) * 100);
      completeMission('dengue', finalScore);
    };

    if (showResult) {
      return (
        <motion.div 
          className="game-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Dengue Quiz Complete!</h2>
          <p>You scored {score} out of {questions.length}</p>
          <p>Points earned: {Math.round((score / questions.length) * 100)}</p>
          <button onClick={finishQuiz} className="primary-btn">
            Claim Badge
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className="game-container"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <h2>Dengue Awareness Quiz</h2>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <div className="question-card">
          <h3>Question {currentQuestion + 1} of {questions.length}</h3>
          <p>{questions[currentQuestion].question}</p>
          <div className="options">
            {questions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={index}
                className="option-btn"
                onClick={() => handleAnswer(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>
        <button onClick={() => setCurrentView('dashboard')} className="back-btn">
          Back to Dashboard
        </button>
      </motion.div>
    );
  };

  // Malaria Sorting Game Component
  const MalariaGame = () => {
    const [items, setItems] = useState([
      { id: 1, text: "Use bed nets", category: "prevention", placed: false },
      { id: 2, text: "High fever", category: "symptom", placed: false },
      { id: 3, text: "Eliminate standing water", category: "prevention", placed: false },
      { id: 4, text: "Chills and sweats", category: "symptom", placed: false },
      { id: 5, text: "Take antimalarial drugs", category: "prevention", placed: false },
      { id: 6, text: "Severe headache", category: "symptom", placed: false }
    ]);
    const [score, setScore] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    const handleDrop = (itemId, category) => {
      const item = items.find(i => i.id === itemId);
      if (item && item.category === category && !item.placed) {
        setItems(prev => prev.map(i => 
          i.id === itemId ? { ...i, placed: true } : i
        ));
        setScore(prev => prev + 1);
        
        // Check if game is complete
        const newItems = items.map(i => 
          i.id === itemId ? { ...i, placed: true } : i
        );
        if (newItems.every(item => item.placed)) {
          setGameComplete(true);
        }
      }
    };

    const finishGame = () => {
      const finalScore = Math.round((score / items.length) * 150);
      completeMission('malaria', finalScore);
    };

    if (gameComplete) {
      return (
        <motion.div 
          className="game-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Malaria Sorting Complete!</h2>
          <p>You correctly sorted {score} out of {items.length} items</p>
          <p>Points earned: {Math.round((score / items.length) * 150)}</p>
          <button onClick={finishGame} className="primary-btn">
            Claim Badge
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className="game-container"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <h2>Malaria Awareness - Sorting Game</h2>
        <p>Drag and drop items into the correct categories</p>
        
        <div className="sorting-game">
          <div className="items-to-sort">
            <h3>Items to Sort:</h3>
            {items.filter(item => !item.placed).map(item => (
              <motion.div
                key={item.id}
                className="sortable-item"
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                whileDrag={{ scale: 1.1, zIndex: 1000 }}
                onClick={() => handleDrop(item.id, item.category)}
              >
                {item.text}
              </motion.div>
            ))}
          </div>
          
          <div className="drop-zones">
            <div className="drop-zone prevention">
              <h4>Prevention Methods</h4>
              {items.filter(item => item.placed && item.category === 'prevention').map(item => (
                <div key={item.id} className="placed-item">{item.text}</div>
              ))}
            </div>
            
            <div className="drop-zone symptoms">
              <h4>Symptoms</h4>
              {items.filter(item => item.placed && item.category === 'symptom').map(item => (
                <div key={item.id} className="placed-item">{item.text}</div>
              ))}
            </div>
          </div>
        </div>
        
        <button onClick={() => setCurrentView('dashboard')} className="back-btn">
          Back to Dashboard
        </button>
      </motion.div>
    );
  };

  // COVID-19 Tap Game Component
  const CovidGame = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [timeLeft, setTimeLeft] = useState(10);

    const questions = [
      {
        question: "Which is the CORRECT way to wear a mask?",
        options: ["Covering nose and mouth", "Only covering mouth", "Under the chin", "On the forehead"],
        correct: 0
      },
      {
        question: "What is the recommended hand washing duration?",
        options: ["5 seconds", "10 seconds", "20 seconds", "1 minute"],
        correct: 2
      },
      {
        question: "What is the safe social distance?",
        options: ["1 foot", "3 feet", "6 feet", "10 feet"],
        correct: 2
      }
    ];

    // Timer effect
    useEffect(() => {
      if (timeLeft > 0 && !showResult) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        // Time's up, move to next question or show result
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setTimeLeft(10);
        } else {
          setShowResult(true);
        }
      }
    }, [timeLeft, showResult, currentQuestion, questions.length]);

    const handleAnswer = (selectedIndex) => {
      if (selectedIndex === questions[currentQuestion].correct) {
        setScore(score + 1);
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setTimeLeft(10);
      } else {
        setShowResult(true);
      }
    };

    const finishGame = () => {
      const finalScore = Math.round((score / questions.length) * 120);
      completeMission('covid', finalScore);
    };

    if (showResult) {
      return (
        <motion.div 
          className="game-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>COVID-19 Challenge Complete!</h2>
          <p>You got {score} out of {questions.length} correct</p>
          <p>Points earned: {Math.round((score / questions.length) * 120)}</p>
          <button onClick={finishGame} className="primary-btn">
            Claim Badge
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className="game-container"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h2>COVID-19 Awareness - Quick Tap</h2>
        <div className="timer">Time: {timeLeft}s</div>
        
        <div className="question-card">
          <h3>Question {currentQuestion + 1} of {questions.length}</h3>
          <p>{questions[currentQuestion].question}</p>
          <div className="tap-options">
            {questions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={index}
                className="tap-btn"
                onClick={() => handleAnswer(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ 
                  backgroundColor: timeLeft <= 3 ? '#ff6b6b' : '#4ecdc4',
                  scale: timeLeft <= 3 ? [1, 1.05, 1] : 1
                }}
                transition={{ repeat: timeLeft <= 3 ? Infinity : 0, duration: 0.5 }}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>
        
        <button onClick={() => setCurrentView('dashboard')} className="back-btn">
          Back to Dashboard
        </button>
      </motion.div>
    );
  };

  // Hygiene Matching Game Component
  const HygieneGame = () => {
    const [pairs, setPairs] = useState([
      { id: 1, habit: "Wash hands", frequency: "Before eating", matched: false },
      { id: 2, habit: "Brush teeth", frequency: "Twice daily", matched: false },
      { id: 3, habit: "Take shower", frequency: "Daily", matched: false },
      { id: 4, habit: "Clean vegetables", frequency: "Before cooking", matched: false }
    ]);
    const [selectedHabit, setSelectedHabit] = useState(null);
    const [selectedFrequency, setSelectedFrequency] = useState(null);
    const [score, setScore] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    const handleSelection = (type, id) => {
      if (type === 'habit') {
        setSelectedHabit(id);
      } else {
        setSelectedFrequency(id);
      }

      // Check for match when both are selected
      if ((type === 'habit' && selectedFrequency === id) || 
          (type === 'frequency' && selectedHabit === id)) {
        // Match found
        setPairs(prev => prev.map(pair => 
          pair.id === id ? { ...pair, matched: true } : pair
        ));
        setScore(prev => prev + 1);
        setSelectedHabit(null);
        setSelectedFrequency(null);
        
        // Check if all matched
        const updatedPairs = pairs.map(pair => 
          pair.id === id ? { ...pair, matched: true } : pair
        );
        if (updatedPairs.every(pair => pair.matched)) {
          setGameComplete(true);
        }
      }
    };

    const finishGame = () => {
      const finalScore = Math.round((score / pairs.length) * 130);
      completeMission('hygiene', finalScore);
    };

    if (gameComplete) {
      return (
        <motion.div 
          className="game-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Hygiene Challenge Complete!</h2>
          <p>You matched {score} out of {pairs.length} pairs</p>
          <p>Points earned: {Math.round((score / pairs.length) * 130)}</p>
          <button onClick={finishGame} className="primary-btn">
            Claim Badge
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className="game-container"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h2>Hygiene Challenge - Matching Game</h2>
        <p>Match the hygiene habits with their recommended frequency</p>
        
        <div className="matching-game">
          <div className="habits-column">
            <h3>Hygiene Habits</h3>
            {pairs.map(pair => (
              <motion.button
                key={`habit-${pair.id}`}
                className={`match-btn ${pair.matched ? 'matched' : ''} ${selectedHabit === pair.id ? 'selected' : ''}`}
                onClick={() => !pair.matched && handleSelection('habit', pair.id)}
                whileHover={{ scale: pair.matched ? 1 : 1.05 }}
                disabled={pair.matched}
              >
                {pair.habit}
              </motion.button>
            ))}
          </div>
          
          <div className="frequencies-column">
            <h3>Frequency</h3>
            {pairs.map(pair => (
              <motion.button
                key={`freq-${pair.id}`}
                className={`match-btn ${pair.matched ? 'matched' : ''} ${selectedFrequency === pair.id ? 'selected' : ''}`}
                onClick={() => !pair.matched && handleSelection('frequency', pair.id)}
                whileHover={{ scale: pair.matched ? 1 : 1.05 }}
                disabled={pair.matched}
              >
                {pair.frequency}
              </motion.button>
            ))}
          </div>
        </div>
        
        <button onClick={() => setCurrentView('dashboard')} className="back-btn">
          Back to Dashboard
        </button>
      </motion.div>
    );
  };

  // Dashboard Component
  const Dashboard = () => {
    return (
      <motion.div 
        className="dashboard"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <header className="dashboard-header">
          <h1>🏥 Health Heroes Dashboard</h1>
          <div className="user-stats">
            <motion.div 
              className="score-display"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="score-label">Total Score</span>
              <span className="score-value">{userScore}</span>
            </motion.div>
          </div>
        </header>

        <section className="badges-section">
          <h2>🏆 Your Badges</h2>
          <div className="badges-container">
            {missions.map(mission => (
              <motion.div
                key={mission.id}
                className={`badge ${badges.includes(mission.id) ? 'earned' : 'locked'}`}
                whileHover={{ scale: badges.includes(mission.id) ? 1.1 : 1 }}
                animate={badges.includes(mission.id) ? { 
                  rotateY: [0, 360],
                  transition: { duration: 2, repeat: Infinity, repeatDelay: 3 }
                } : {}}
              >
                <div className="badge-icon">
                  {mission.id === 'dengue' && '🦟'}
                  {mission.id === 'malaria' && '🩺'}
                  {mission.id === 'covid' && '😷'}
                  {mission.id === 'hygiene' && '🧼'}
                </div>
                <span className="badge-name">{mission.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="missions-section">
          <h2>🎮 Health Missions</h2>
          <div className="missions-grid">
            {missions.map((mission, index) => (
              <motion.div
                key={mission.id}
                className={`mission-card ${completedMissions.includes(mission.id) ? 'completed' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="mission-icon">
                  {mission.id === 'dengue' && '🦟'}
                  {mission.id === 'malaria' && '🩺'}
                  {mission.id === 'covid' && '😷'}
                  {mission.id === 'hygiene' && '🧼'}
                </div>
                <h3>{mission.name}</h3>
                <p>{mission.type}</p>
                <p className="mission-points">{mission.points} points</p>
                <motion.button
                  className={`mission-btn ${completedMissions.includes(mission.id) ? 'completed-btn' : 'start-btn'}`}
                  onClick={() => !completedMissions.includes(mission.id) && setCurrentView(mission.id)}
                  whileTap={{ scale: 0.95 }}
                  disabled={completedMissions.includes(mission.id)}
                >
                  {completedMissions.includes(mission.id) ? '✅ Completed' : 'Start Mission'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </section>

        <footer className="dashboard-footer">
          <p>Complete all missions to become a Health Hero! 🦸‍♂️</p>
          <div className="progress-stats">
            <span>Missions Completed: {completedMissions.length}/{missions.length}</span>
          </div>
        </footer>
      </motion.div>
    );
  };

  // Main render with view switching
  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {currentView === 'dashboard' && <Dashboard key="dashboard" />}
        {currentView === 'dengue' && <DengueQuiz key="dengue" />}
        {currentView === 'malaria' && <MalariaGame key="malaria" />}
        {currentView === 'covid' && <CovidGame key="covid" />}
        {currentView === 'hygiene' && <HygieneGame key="hygiene" />}
      </AnimatePresence>
    </div>
  );
};

export default App;