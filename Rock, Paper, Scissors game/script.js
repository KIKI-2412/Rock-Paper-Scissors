const choices = document.querySelectorAll('.choice');
const resultText = document.getElementById('resultText');
const scoreElement = document.getElementById('score');

let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) return 'draw';
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

function updateScore(winner) {
    if (winner === 'player') {
        playerScore += 1;
    } else if (winner === 'computer') {
        computerScore += 1;
    }
    scoreElement.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
}

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const playerChoice = choice.dataset.choice;
        const computerChoice = getComputerChoice();
        const winner = determineWinner(playerChoice, computerChoice);

        if (winner === 'draw') {
            resultText.textContent = `It's a draw! Both chose ${playerChoice}.`;
        } else if (winner === 'player') {
            resultText.textContent = `You win! ${playerChoice} beats ${computerChoice}.`;
        } else {
            resultText.textContent = `You lose! ${computerChoice} beats ${playerChoice}.`;
        }

        updateScore(winner);
    });
});
