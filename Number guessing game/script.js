const guessBtn = document.getElementById('guess-btn');
const messagesContainer = document.getElementById('messages');
let randomNumber = Math.floor(Math.random() * 100) + 1;
let lives = document.getElementById('lives');

let attempt = 0;
let gameLives = 5;

function guess(){
    const guessInputEl = document.getElementById('guess-input')
    const guessInput = parseInt(guessInputEl.value, 10);
    guessInputEl.value = ''
    messagesContainer.style.display = 'block';
    const message = document.createElement('p')
    if (isNaN(guessInput)) {
        message.textContent = 'Please enter a valid number!';
        messagesContainer.appendChild(message);
        return;
    }
    attempt++;
    if(guessInput > randomNumber){
        message.textContent = `🎈 Your guess of ${guessInput} is too high`;        
        gameLives--;
        lives.textContent = gameLives;
    }else if(guessInput === randomNumber){
        message.textContent = `🎉Correct!, You guessed the number after ${attempt} attempts`;
        guessInputEl.disabled = true;
    }else{
        message.textContent = `⚓ Your guess of ${guessInput} is too low`;
        gameLives--;
        lives.textContent = gameLives;
    }
    messagesContainer.appendChild(message)
    if(gameLives === 0){
        const gameOverMessage = document.createElement('p');
        gameOverMessage.textContent =`💀 Game Over! The number was ${randomNumber}.`;
        messagesContainer.appendChild(gameOverMessage);
        guessInputEl.disabled = true;
        guessBtn.disabled = true;
        return
    }

}

guessBtn.addEventListener('click', guess);