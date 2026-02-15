# Math Tug of War - Quiz Game

An interactive educational gaming experience where two teams compete in a fast-paced mathematics quiz using a tug-of-war rope visual metaphor.

## 🎮 Game Overview

**Math Tug of War** is a competitive educational game designed to make learning mathematics fun and engaging. Two players or teams solve quick math problems within a 60-second time limit. Each correct answer pulls the rope toward their side on the scoreboard.

## ✨ Features

- **Real-time Scoring**: Visual rope animation that moves based on each team's performance
- **Timed Gameplay**: 60-second countdown timer for fast-paced action
- **Dynamic Difficulty**: Randomly generated math problems with three operations:
  - Addition (numbers 1-20)
  - Subtraction (numbers maintaining valid answers)
  - Multiplication (numbers 2-10)
- **Instant Feedback**: Immediate visual and textual feedback for correct and incorrect answers
- **Celebration Animations**: Engaging animations for correct answers including bounces, spins, and confetti
- **Winner Declaration**: Automatic winner determination and trophy display
- **Easy Reset**: Quick restart button to begin a new game

## 🛠️ Technologies Used

- **React 18**: Component-based UI framework
- **Babel**: JavaScript transpiler for JSX support
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React Icons**: Beautiful icon library

## 📋 Game Rules

1. Press "Start Game" to begin
2. Each team answers math questions as fast as they can
3. Type your answer and press Enter or click Submit
4. **Correct Answer**: Pull the rope toward your side and increment your score
5. **Incorrect Answer**: No points awarded
6. Game ends after 60 seconds
7. Team with more points wins and is awarded the trophy

## 🎯 How to Play

### Starting the Game
- Open `index.html` in a web browser
- Click the "Start Game" button

### During Gameplay
- **Team 1** solves math problems on the left side
- **Team 2** solves math problems on the right side
- Enter your answer in the input field
- Press **Enter** or click the **Submit** button
- A new question appears immediately after submission
- Watch the rope move as scores change

### End of Game
- After 60 seconds, the game ends automatically
- The winning team is displayed with a trophy
- Click "Play Again" to restart

## 📁 File Structure

```
Tug-of-War-Mathematics-Game/
├── index.html                 # Main HTML file with styling and React setup
├── tug-of-war-quiz (1).jsx   # Game logic and React components
└── README.md                  # This file
```

## 🚀 Getting Started

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required

### Running the Game
1. Navigate to the project folder
2. Open `index.html` in your web browser
3. Start playing!

## 🎨 Visual Elements

- **Animated Rope**: Moves dynamically based on team scores
- **Score Display**: Clear numeric scores for both teams
- **Timer**: Large countdown timer showing remaining time
- **Question Display**: Large, readable math problems
- **Feedback Messages**: Immediate text feedback for answers
- **Celebration Effects**: Animations on correct answers
- **Trophy Icon**: Displayed when a team wins

## 🔧 Customization

### To Adjust Game Duration
Edit the timer start value in the code (currently set to 60 seconds)

### To Change Difficulty
Modify the number ranges in the `generateQuestion()` function:
- Increase `Math.random() * 20` for larger numbers
- Adjust operation mix by modifying the `operations` array

## 📝 Notes

- The game is fully responsive and works on desktop and tablet devices
- All styling uses Tailwind CSS utility classes for easy customization
- React state management handles all game logic and animations
- No external dependencies required beyond the CDN scripts

## 👨‍💻 Author

Created as an educational gaming project to combine mathematics learning with competitive fun.

## 📄 License

This project is open source and available for educational use.

---

**Have fun learning math while competing with friends! 🎓🏆**
