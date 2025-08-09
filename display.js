// this focuses on DOM Manipulation
// DOM Elements
const buttons = document.querySelectorAll('button');
const player1 = document.querySelector('#player1');
const player2 = document.querySelector('#player2');
const score1 = document.querySelector('#score1');
const score2 = document.querySelector('#score2');
const content = document.querySelector('body');
const congrats = document.querySelector('#congrats');
const drawDisplay = document.querySelector('#draw');

// Game State 
let draw = 0;
let playerTurn = 0; 
let scorePlayer1 = 0;
let scorePlayer2 = 0;
let player1_Won = false;
let player2_Won = false;


// this function shows whose turn it is
const checkTurn = () => {
    if(playerTurn % 2 == 0){
        player1.setAttribute('class', 'show');
        player2.setAttribute('class', 'hide');
    }else{
        player1.setAttribute('class', 'hide');
        player2.setAttribute('class', 'show');
    }
};


// function for clearing the board and also resets the game state
const reset = () => {
    draw = 0;
    scorePlayer1 = 0;
    scorePlayer2 = 0;
    playerTurn = 0;
    player1_Won = false;
    player2_Won = false;

    score1.innerHTML = scorePlayer1;
    score2.innerHTML = scorePlayer2;
    drawDisplay.innerHTML = draw;
    
    buttons.forEach(button => {
        button.innerHTML = '';
    });
    checkTurn();
};


// this function is called to clear the board when there's a winner
// but score remains
const playAgain = () => {
    playerTurn = 0;
    player1_Won = false;
    player2_Won = false;

    buttons.forEach(button => {
        button.innerHTML = '';
    });
    checkTurn();
}


// function for displaying x and o, x for even and o for odd
const clicked = (index) => {
    if(player1_Won !== true && player2_Won !== true && buttons[index].innerHTML === ''){
        if(playerTurn % 2 == 0){
            buttons[index].innerHTML = 'x';
            buttons[index].style.color = 'whitesmoke';
        }else{
            buttons[index].innerHTML = 'o';
            buttons[index].style.color = 'blue';
        }
        playerTurn++;
        checkTurn();
        winner();
    }
};


// PopUp animation
const popUp = () => {
    if(player1_Won){
        congrats.style.display = 'flex';
        congrats.innerHTML = 'Player 1 Wins!';
        congrats.setAttribute('class','bg_white');
    }
    else if(player2_Won){
        congrats.style.display = 'flex';
        congrats.innerHTML = 'Player 2 Wins!';
        congrats.setAttribute('class','bg_blue');
    }
    else{
        draw++;
        drawDisplay.innerHTML = draw;
        congrats.innerHTML = 'Draw!';
        congrats.style.display = 'flex';
        congrats.setAttribute('class','bg_white');
    }
    setTimeout(() => {
        congrats.style.display = 'none';
        setTimeout(playAgain, 10);
    }, 1000);
};

