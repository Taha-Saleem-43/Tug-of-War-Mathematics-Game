import React, { useState, useEffect } from 'react';
import { Check, X, Trophy, RotateCcw } from 'lucide-react';

export default function TugOfWarQuiz() {
  // Game state
  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);
  const [team1Question, setTeam1Question] = useState(null);
  const [team2Question, setTeam2Question] = useState(null);
  const [team1Answer, setTeam1Answer] = useState('');
  const [team2Answer, setTeam2Answer] = useState('');
  const [timer, setTimer] = useState(60);
  const [gameActive, setGameActive] = useState(false);
  const [ropePosition, setRopePosition] = useState(50);
  const [winner, setWinner] = useState(null);
  const [team1Feedback, setTeam1Feedback] = useState('');
  const [team2Feedback, setTeam2Feedback] = useState('');
  const [team1IsCorrect, setTeam1IsCorrect] = useState(null);
  const [team2IsCorrect, setTeam2IsCorrect] = useState(null);

  // Generate random math question
  const generateQuestion = () => {
    const operations = ['+', '-', '×'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, answer;

    if (operation === '+') {
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      answer = num1 + num2;
    } else if (operation === '-') {
      num1 = Math.floor(Math.random() * 20) + 10;
      num2 = Math.floor(Math.random() * num1);
      answer = num1 - num2;
    } else {
      num1 = Math.floor(Math.random() * 10) + 2;
      num2 = Math.floor(Math.random() * 10) + 2;
      answer = num1 * num2;
    }

    return {
      question: `${num1} ${operation} ${num2}`,
      answer: answer
    };
  };

  // Start game
  const startGame = () => {
    setGameActive(true);
    setTimer(60);
    setTeam1Score(0);
    setTeam2Score(0);
    setRopePosition(50);
    setWinner(null);
    setTeam1Question(generateQuestion());
    setTeam2Question(generateQuestion());
    setTeam1Answer('');
    setTeam2Answer('');
    setTeam1Feedback('');
    setTeam2Feedback('');
    setTeam1IsCorrect(null);
    setTeam2IsCorrect(null);
  };

  // Timer countdown
  useEffect(() => {
    if (gameActive && timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      setGameActive(false);
      // Determine winner
      if (team1Score > team2Score) {
        setWinner('team1');
      } else if (team2Score > team1Score) {
        setWinner('team2');
      } else {
        setWinner('tie');
      }
    }
  }, [gameActive, timer, team1Score, team2Score]);

  // Update rope position based on scores
  useEffect(() => {
    const totalScore = team1Score + team2Score;
    if (totalScore > 0) {
      const newPosition = 50 + ((team2Score - team1Score) / totalScore) * 40;
      setRopePosition(Math.max(10, Math.min(90, newPosition)));
    } else {
      setRopePosition(50);
    }
  }, [team1Score, team2Score]);

  // Handle answer submission
  const submitAnswer = (team) => {
    if (team === 1) {
      if (team1Answer === team1Question.answer.toString()) {
        setTeam1Score(team1Score + 1);
        setTeam1Feedback('✓ Correct!');
        setTeam1IsCorrect(true);
        createConfetti();
        createWidget(1);
      } else {
        setTeam1Feedback('✗ Wrong!');
        setTeam1IsCorrect(false);
      }
      setTimeout(() => {
        setTeam1Feedback('');
        setTeam1IsCorrect(null);
      }, 1000);
      setTeam1Question(generateQuestion());
      setTeam1Answer('');
    } else {
      if (team2Answer === team2Question.answer.toString()) {
        setTeam2Score(team2Score + 1);
        setTeam2Feedback('✓ Correct!');
        setTeam2IsCorrect(true);
        createConfetti();
        createWidget(2);
      } else {
        setTeam2Feedback('✗ Wrong!');
        setTeam2IsCorrect(false);
      }
      setTimeout(() => {
        setTeam2Feedback('');
        setTeam2IsCorrect(null);
      }, 1000);
      setTeam2Question(generateQuestion());
      setTeam2Answer('');
    }
  };

  // Create confetti particles
  const createConfetti = () => {
    for (let i = 0; i < 12; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = Math.random() * 8 + 6 + 'px';
      confetti.style.height = Math.random() * 8 + 6 + 'px';
      confetti.style.borderRadius = '50%';
      confetti.style.pointerEvents = 'none';
      confetti.style.zIndex = '999';
      
      const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#FF8C42', '#A8E6CF'];
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * window.innerWidth + 'px';
      confetti.style.top = '-10px';
      
      confetti.className = 'animate-confetti-fall';
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 2500);
    }
  };

  // Create celebration widget with emojis falling from top
  const createWidget = (team) => {
    const emojis = ['🎉', '⭐', '✨', '🌟', '💫', '🎊', '👍', '🔥', '🎈', '🏆'];
    for (let i = 0; i < 8; i++) {
      const widget = document.createElement('div');
      widget.style.position = 'fixed';
      widget.style.pointerEvents = 'none';
      widget.style.zIndex = '1000';
      widget.style.fontSize = Math.random() * 24 + 32 + 'px';
      widget.style.fontWeight = 'bold';
      widget.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      
      // Random horizontal position across the screen
      const startX = Math.random() * window.innerWidth;
      widget.style.left = startX + 'px';
      widget.style.top = '-50px';
      
      document.body.appendChild(widget);
      
      // Animate widget falling from top with rotation and bounce
      let top = -50;
      let rotation = 0;
      let xOffset = 0;
      let swayDirection = Math.random() > 0.5 ? 1 : -1;
      
      const interval = setInterval(() => {
        top += 6;
        rotation += 12;
        xOffset += swayDirection * 1.5;
        
        // Sway effect
        if (Math.abs(xOffset) > 30) {
          swayDirection *= -1;
        }
        
        widget.style.top = top + 'px';
        widget.style.transform = `translateX(${xOffset}px) rotate(${rotation}deg) scaleY(${Math.cos(top / 100)})`;
        widget.style.opacity = Math.max(0, 1 - (top - 100) / 400);
        
        if (top > window.innerHeight + 100) {
          clearInterval(interval);
          widget.remove();
        }
      }, 20);
    }
  };

  // Handle number button click
  const addNumber = (team, num) => {
    if (team === 1) {
      if (team1Answer.length < 4) {
        setTeam1Answer(team1Answer + num);
      }
    } else {
      if (team2Answer.length < 4) {
        setTeam2Answer(team2Answer + num);
      }
    }
  };

  // Clear answer
  const clearAnswer = (team) => {
    if (team === 1) {
      setTeam1Answer('');
    } else {
      setTeam2Answer('');
    }
  };

  // Number pad component
  const NumberPad = ({ team, answer, onNumberClick, onSubmit, onClear }) => (
    <div className="grid grid-cols-3 gap-3 mt-4">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
        <button
          key={num}
          onClick={() => onNumberClick(team, num.toString())}
          disabled={!gameActive}
          className="bg-gradient-to-br from-yellow-300 to-yellow-400 hover:from-yellow-400 hover:to-yellow-500 disabled:bg-gray-300 text-3xl font-black text-orange-700 py-4 rounded-xl shadow-lg transition-all transform active:scale-95 disabled:cursor-not-allowed hover:scale-105"
        >
          {num}
        </button>
      ))}
      <button
        onClick={() => onClear(team)}
        disabled={!gameActive}
        className="bg-gradient-to-br from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 disabled:bg-gray-300 text-white py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center disabled:cursor-not-allowed hover:scale-105"
      >
        <X className="w-6 h-6" />
      </button>
      <button
        onClick={() => onNumberClick(team, '0')}
        disabled={!gameActive}
        className="bg-gradient-to-br from-yellow-300 to-yellow-400 hover:from-yellow-400 hover:to-yellow-500 disabled:bg-gray-300 text-3xl font-black text-orange-700 py-4 rounded-xl shadow-lg transition-all transform active:scale-95 disabled:cursor-not-allowed hover:scale-105"
      >
        0
      </button>
      <button
        onClick={() => onSubmit(team)}
        disabled={!gameActive || answer === ''}
        className="bg-gradient-to-br from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 disabled:bg-gray-300 text-white py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center disabled:cursor-not-allowed hover:scale-105"
      >
        <Check className="w-6 h-6" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 p-4 relative overflow-hidden">
      {/* Floating decorative bubbles background */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white opacity-20 rounded-full animate-pulse"></div>
      <div className="absolute top-32 right-20 w-32 h-32 bg-yellow-200 opacity-30 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-blue-200 opacity-20 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-6xl font-black text-white drop-shadow-2xl mb-2 transform perspective" style={{textShadow: '3px 3px 0px rgba(0,0,0,0.3), 0px 5px 15px rgba(0,0,0,0.2)'}}>
            🎯 MATH TUG OF WAR 🎯
          </h1>
          <p className="text-2xl text-white drop-shadow-lg font-bold">💪 Solve to WIN! 💪</p>
        </div>

        {/* Main Game Layout */}
        <div className="flex gap-4 mb-6">
          {/* Team 1 Calculator (Far Left) */}
          <div className="w-80 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl shadow-2xl p-6 flex-shrink-0 border-4 border-blue-700">
            <div className="text-center mb-4">
              <h2 className="text-4xl font-black text-white drop-shadow-lg">Team 1 💙</h2>
            </div>

            {/* Question Display */}
            <div className="bg-gradient-to-br from-indigo-900 to-black rounded-2xl p-6 mb-4 min-h-32 flex items-center justify-center border-3 border-yellow-400">
              {gameActive && team1Question ? (
                <div className="text-center">
                  <div className="text-6xl font-black text-yellow-300 mb-4 drop-shadow-lg">
                    {team1Question.question} = ?
                  </div>
                  {team1Feedback && (
                    <div className={`text-4xl font-black drop-shadow-lg animate-bounce-scale ${team1Feedback.includes('✓') ? 'text-green-400' : 'text-red-400'}`}>
                      {team1Feedback}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-3xl text-white text-center font-bold">
                  {winner ? '🎮 Game Over!' : '🎮 Press START!'}
                </div>
              )}
            </div>

            {/* Answer Display */}
            <div className="bg-white rounded-xl p-4 mb-4 min-h-20 flex items-center justify-center border-3 border-yellow-400">
              <div className="text-5xl font-black text-blue-600 drop-shadow-sm">
                {team1Answer || '_'}
              </div>
            </div>

            {/* Number Pad */}
            <NumberPad
              team={1}
              answer={team1Answer}
              onNumberClick={addNumber}
              onSubmit={submitAnswer}
              onClear={clearAnswer}
            />
          </div>

          {/* Center Area (Timer, Scores, Rope) */}
          <div className="flex-1 bg-white rounded-3xl shadow-2xl p-6 flex flex-col">
            {/* Timer */}
            <div className="text-center mb-4">
              <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-4 shadow-lg inline-block">
                <div className="text-lg font-bold text-white mb-1">⏱️ TIME</div>
                <div className="text-6xl font-bold text-white">{timer}</div>
              </div>
            </div>

            {/* Score Display */}
            <div className="flex justify-around mb-4 gap-4">
              <div className={`bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 text-center min-w-40 shadow-xl transform transition-all ${
                team1IsCorrect === true ? 'scale-110 animate-power-up' : ''
              }`}>
                <div className="text-lg font-bold text-white mb-2">⭐ Team 1 ⭐</div>
                <div className="text-5xl font-black text-yellow-300 drop-shadow-lg">{team1Score}</div>
              </div>
              <div className={`bg-gradient-to-br from-red-400 to-red-600 rounded-2xl p-6 text-center min-w-40 shadow-xl transform transition-all ${
                team2IsCorrect === true ? 'scale-110 animate-power-up' : ''
              }`}>
                <div className="text-lg font-bold text-white mb-2">⭐ Team 2 ⭐</div>
                <div className="text-5xl font-black text-yellow-300 drop-shadow-lg">{team2Score}</div>
              </div>
            </div>

            {/* Tug of War Visualization */}
            <div className="flex-1 relative bg-gradient-to-b from-yellow-100 to-green-200 rounded-2xl p-4 min-h-96 border-4 border-yellow-600 overflow-hidden">
              {/* Decorative stars background */}
              <div className="absolute top-5 left-10 text-3xl opacity-50">⭐</div>
              <div className="absolute top-10 right-20 text-2xl opacity-50">✨</div>
              <div className="absolute bottom-24 left-20 text-2xl opacity-50">⭐</div>
              
              {/* Ground line */}
              <div className="absolute bottom-20 left-0 right-0 h-2 bg-amber-800"></div>
              
              {/* Grass tufts */}
              <div className="absolute bottom-20 left-5 text-3xl">🌿</div>
              <div className="absolute bottom-20 right-5 text-3xl">🌿</div>

              {/* Victory zones */}
              <div className="absolute left-0 top-0 bottom-0 w-1/6 bg-blue-400 opacity-20 rounded-l-2xl"></div>
              <div className="absolute right-0 top-0 bottom-0 w-1/6 bg-red-400 opacity-20 rounded-r-2xl"></div>

              {/* Center line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-400 transform -translate-x-1/2"></div>

              {/* Rope */}
              <div className="absolute top-1/3 left-0 right-0 h-3 bg-amber-700 rounded shadow-lg"></div>

              {/* Flag on rope */}
              <div
                className="absolute top-1/3 transform -translate-y-1/2 transition-all duration-500 ease-out"
                style={{ left: `${ropePosition}%` }}
              >
                <div className="relative animate-wiggle">
                  <div className="w-2 h-16 bg-gray-800 mx-auto"></div>
                  <div className="absolute top-0 left-1 w-8 h-5 bg-yellow-300 border-2 border-yellow-600 rounded shadow-md"></div>
                </div>
              </div>

              {/* Team 1 Character (Left) */}
              <div
                className={`absolute bottom-16 left-12 transition-all duration-300 ${
                  team1IsCorrect === true ? 'animate-bounce-celebration' : ''
                }`}
                style={{
                  transform: `translateX(${(50 - ropePosition) * 0.3}px) rotate(${(ropePosition - 50) * 0.2}deg)`
                }}
              >
                <div className="text-7xl filter drop-shadow-lg hover:scale-110 transition-transform">💪</div>
                <div className="text-center text-xs font-bold text-blue-700 mt-1 drop-shadow">PULL!</div>
              </div>

              {/* Team 2 Character (Right) */}
              <div
                className={`absolute bottom-16 right-12 transition-all duration-300 ${
                  team2IsCorrect === true ? 'animate-bounce-celebration' : ''
                }`}
                style={{
                  transform: `translateX(${(ropePosition - 50) * 0.3}px) rotate(${(ropePosition - 50) * 0.2}deg) scaleX(-1)`
                }}
              >
                <div className="text-7xl filter drop-shadow-lg hover:scale-110 transition-transform">💪</div>
                <div className="text-center text-xs font-bold text-red-700 mt-1 drop-shadow" style={{ transform: 'scaleX(-1)' }}>PULL!</div>
              </div>

              {/* Winner Display */}
              {winner && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-2xl">
                  <div className="bg-white rounded-2xl p-6 text-center">
                    {winner === 'tie' ? (
                      <>
                        <div className="text-5xl mb-2">🤝</div>
                        <div className="text-3xl font-bold text-gray-800">It's a Tie!</div>
                      </>
                    ) : (
                      <>
                        <div className="text-5xl mb-2">🏆</div>
                        <div className={`text-3xl font-bold ${winner === 'team1' ? 'text-blue-600' : 'text-red-600'}`}>
                          {winner === 'team1' ? 'Team 1 Wins!' : 'Team 2 Wins!'}
                        </div>
                        <div className="text-xl text-gray-600 mt-2">
                          {winner === 'team1' ? team1Score : team2Score} - {winner === 'team1' ? team2Score : team1Score}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Start/Reset Button */}
            <button
              onClick={startGame}
              className="mt-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-xl"
            >
              {gameActive ? <RotateCcw className="w-6 h-6" /> : <Trophy className="w-6 h-6" />}
              {gameActive ? 'Restart Game' : 'Start Game'}
            </button>
          </div>

          {/* Team 2 Calculator (Far Right) */}
          <div className="w-80 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl shadow-2xl p-6 flex-shrink-0 border-4 border-red-700">
            <div className="text-center mb-4">
              <h2 className="text-4xl font-black text-white drop-shadow-lg">Team 2 ❤️</h2>
            </div>

            {/* Question Display */}
            <div className="bg-gradient-to-br from-indigo-900 to-black rounded-2xl p-6 mb-4 min-h-32 flex items-center justify-center border-3 border-yellow-400">
              {gameActive && team2Question ? (
                <div className="text-center">
                  <div className="text-6xl font-black text-yellow-300 mb-4 drop-shadow-lg">
                    {team2Question.question} = ?
                  </div>
                  {team2Feedback && (
                    <div className={`text-4xl font-black drop-shadow-lg animate-bounce-scale ${team2Feedback.includes('✓') ? 'text-green-400' : 'text-red-400'}`}>
                      {team2Feedback}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-3xl text-white text-center font-bold">
                  {winner ? '🎮 Game Over!' : '🎮 Press START!'}
                </div>
              )}
            </div>

            {/* Answer Display */}
            <div className="bg-white rounded-xl p-4 mb-4 min-h-20 flex items-center justify-center border-3 border-yellow-400">
              <div className="text-5xl font-black text-red-600 drop-shadow-sm">
                {team2Answer || '_'}
              </div>
            </div>

            {/* Number Pad */}
            <NumberPad
              team={2}
              answer={team2Answer}
              onNumberClick={addNumber}
              onSubmit={submitAnswer}
              onClear={clearAnswer}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">📚 How to Play:</h3>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <div className="text-4xl mb-2">1️⃣</div>
              <p className="text-gray-700">Press <strong>Start Game</strong> to begin</p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">2️⃣</div>
              <p className="text-gray-700">Solve the <strong>math problem</strong> shown</p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">3️⃣</div>
              <p className="text-gray-700">Use the <strong>number pad</strong> to answer</p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">4️⃣</div>
              <p className="text-gray-700">Press <strong>✓</strong> to submit your answer</p>
            </div>
          </div>
          <p className="text-center text-lg text-gray-700 mt-4">
            🏆 <strong>Get more points to pull the rope and win!</strong> You have 60 seconds! 🏆
          </p>
        </div>
      </div>
    </div>
  );
}
