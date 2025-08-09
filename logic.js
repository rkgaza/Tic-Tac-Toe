// this focuses on the game mechanics
// when this function is called it checks all the winning combinations 
const winner = () => {
    const winningCombinations = [
        // horizontal winning combinations
        [0,1,2],
        [3,4,5],
        [6,7,8],

        // vertical winning combinations
        [0,3,6],
        [1,4,7],
        [2,5,8],

        // diagonal winning combinations
        [0,4,8],
        [2,4,6]
    ];

    for(let i=0; i<winningCombinations.length; i++){
        let [a, b, c] = winningCombinations[i];

        if(buttons[a].innerHTML === buttons[b].innerHTML && buttons[b].innerHTML === buttons[c].innerHTML){
            if(buttons[a].innerHTML === 'x'){
                buttons.forEach((button, index) => {
                    if(![a,b,c].includes(index)){
                        button.innerHTML = '';
                    }
                });
                scorePlayer1++;
                player1_Won = true;
                setTimeout(popUp, 1000);
                score1.innerHTML = scorePlayer1;
                break;
            }
            else if(buttons[a].innerHTML === 'o'){
                buttons.forEach((button, index) => {
                    if(![a,b,c].includes(index)){
                        button.innerHTML = '';
                    }
                });
                scorePlayer2++;
                player2_Won = true;
                setTimeout(popUp, 1000);
                score2.innerHTML = scorePlayer2;
                break;
            }
        }
    }
    // playerTurn equals to 9 means there's no more chance to / the board is full
    // so this is going to be a draw
    if(playerTurn === 9){
        return popUp();
    }
};
