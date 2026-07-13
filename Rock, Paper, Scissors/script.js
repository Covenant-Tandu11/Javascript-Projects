const playerScore = document.getElementById('player-score');
const botScore = document.getElementById('bot-score');
const resultDisplay = document.getElementById('result');
const choiceButtons = document.querySelectorAll('.choice-btn');
const playersChoice = document.getElementById('player-choice');
const botChoice = document.getElementById('computer-choice');

let playerPoints = 0;
let botPoints = 0;

let choices = ['Rock', 'Paper', 'Scissors'];

choiceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        playGame(btn.textContent)

    })
});

function getcomputerChoice(){
    const randomIndex = Math.floor(Math.random() * choices.length)
    return choices[randomIndex]
}

function playGame(playerChoice){
    let computerChoice = getcomputerChoice();

    switch (true) {
    case playerChoice === computerChoice:
        resultDisplay.textContent = 'It\'s a tie 🪢'
        break;
    
    case (playerChoice === 'Rock'  && computerChoice === 'Scissors'):
    case (playerChoice === 'Scissors' && computerChoice === 'Paper'):
    case (playerChoice === 'Paper' && computerChoice === 'Rock'):
        playerPoints++;
        resultDisplay.textContent = 'You win🥳'
        playerScore.textContent = playerPoints
        break;

    default:
        botPoints++
        resultDisplay.textContent = "Computer wins this round! 🤖";
        botScore.textContent = botPoints
        break;
}
    playersChoice.textContent = `You chose: ${playerChoice}`
    botChoice.textContent = `Bot Chose: ${computerChoice}`;
    console.log(computerChoice);
}

