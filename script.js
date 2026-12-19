import {
  addLeaderboardResult,
  isCorrectAnswer,
  readLeaderboard,
} from "./game-logic.js";

// Dell trivia questions (easy)
const questions = {
  A: {
    question: "What year was Dell founded?",
    options: ["1984", "1990", "2000"],
    answer: "1984",
  },
  B: {
    question: "Who founded Dell?",
    options: ["Bill Gates", "Steve Jobs", "Michael Dell"],
    answer: "Michael Dell",
  },
  C: {
    question: "What is Dell’s popular laptop series?",
    options: ["XPS", "ThinkPad", "MacBook"],
    answer: "XPS",
  },
  D: {
    question: "What color is Dell’s logo?",
    options: ["Blue", "Red", "Green"],
    answer: "Blue",
  },
  E: {
    question: "Which operating system is pre-installed on most Dell PCs?",
    options: ["Windows", "Linux", "MacOS"],
    answer: "Windows",
  },
  F: {
    question: "Dell’s Alienware brand is known for?",
    options: ["Gaming", "Office Work", "Medical Use"],
    answer: "Gaming",
  },
};

let correctAnswers = 0;
const totalQuestions = Object.keys(questions).length;
const playerNameInput = document.getElementById("player-name");
const enteredName = playerNameInput?.value ?? "Player";
const playerName = enteredName.trim().slice(0, 40) || "Player";
const answeredQuestions = new Set();
let leaderboard = readLeaderboard(localStorage);

const puzzleGrid = document.getElementById("puzzle-grid");
Object.keys(questions).forEach((letter) => {
  const tile = document.createElement("button");
  tile.classList.add("puzzle-tile");
  tile.type = "button";
  tile.textContent = letter;
  tile.setAttribute("aria-label", `Open trivia question ${letter}`);
  tile.addEventListener("click", () => showQuestion(letter));
  puzzleGrid.appendChild(tile);
});

function showQuestion(letter) {
  if (!questions[letter] || answeredQuestions.has(letter)) return;

  document.getElementById("question-text").textContent = questions[letter].question;
  const optionsContainer = document.getElementById("options");
  optionsContainer.replaceChildren();

  questions[letter].options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(letter, option, button));
    optionsContainer.appendChild(button);
  });
}

function checkAnswer(letter, chosenOption, button) {
  const question = questions[letter];
  if (!question || answeredQuestions.has(letter)) return;

  answeredQuestions.add(letter);
  const tile = [...puzzleGrid.children].find((item) => item.textContent === letter);
  document.querySelectorAll("#options button").forEach((optionButton) => {
    optionButton.disabled = true;
  });
  if (tile) {
    tile.disabled = true;
    tile.setAttribute("aria-disabled", "true");
  }

  const correct = isCorrectAnswer(question, chosenOption);
  const sound = document.getElementById(
    correct ? "correct-sound" : "wrong-sound",
  );
  button.classList.add(correct ? "correct" : "wrong");
  if (tile) {
    tile.style.animation = `${correct ? "correct" : "wrong"}Answer 0.5s forwards`;
  }
  sound.currentTime = 0;
  sound.play().catch(() => {
    // Audio may be unavailable or blocked. Visual feedback remains available.
  });

  if (correct) correctAnswers++;
  delete questions[letter];

  setTimeout(() => {
    if (Object.keys(questions).length === 0) showFinalImage();
  }, 1000);
}

function showFinalImage() {
  const questionBox = document.getElementById("question-box");
  questionBox.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = "Game Over!";
  const result = document.createElement("p");
  result.textContent = `${playerName}, you got ${correctAnswers} out of ${totalQuestions} correct!`;
  const image = document.createElement("img");
  image.id = "final-image";
  image.src =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Dell_Logo.svg/512px-Dell_Logo.svg.png";
  image.alt = "Dell Logo";
  questionBox.append(heading, result, image);

  updateLeaderboard(playerName, correctAnswers);
}

function renderLeaderboard() {
  const scoreList = document.getElementById("score-list");
  scoreList.replaceChildren();

  leaderboard.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = `${entry.name}: ${entry.score}`;
    scoreList.appendChild(item);
  });
}

function updateLeaderboard(name, score) {
  leaderboard = addLeaderboardResult(leaderboard, name, score);
  try {
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  } catch {
    // The result remains visible for this session if storage is unavailable.
  }
  renderLeaderboard();
}

document.addEventListener("DOMContentLoaded", renderLeaderboard);
