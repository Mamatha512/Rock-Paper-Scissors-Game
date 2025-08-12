const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const resultText = document.getElementById("result");

const hands = {
  rock: "C:\Users\mamat\OneDrive\Desktop\projects\Rock Paper Scissor Game Project\rock.png",
  paper: "C:\Users\mamat\OneDrive\Desktop\projects\Rock Paper Scissor Game Project\paper.png",
  scissors: "C:\Users\mamat\OneDrive\Desktop\projects\Rock Paper Scissor Game Project\scissors.png"
};

function play(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  // Animate hands
  playerHand.style.transform = "scale(0.9)";
  computerHand.style.transform = "scale(0.9)";
  setTimeout(() => {
    playerHand.src = hands[playerChoice];
    computerHand.src = hands[computerChoice];
    playerHand.style.transform = "scale(1)";
    computerHand.style.transform = "scale(1)";
    checkWinner(playerChoice, computerChoice);
  }, 300);
}

function checkWinner(player, computer) {
  if (player === computer) {
    resultText.textContent = "It's a Tie!";
  } else if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    resultText.textContent = "🎉 You Win!";
  } else {
    resultText.textContent = "💻 Computer Wins!";
  }
}