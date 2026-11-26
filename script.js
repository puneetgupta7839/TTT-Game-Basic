
const cell=document.querySelectorAll('.cell');
let  player='O';
let isGameOver=false;
const jsConfetti = new JSConfetti()
function playerclick(cell){
    if (isGameOver) {
        return;
    }
    if (cell.innerHTML === '') {
        cell.innerHTML = player;
        
    }
    
    checkWinner();
    if (isGameOver) {
        return;
    }
    if (player === 'O') {
            player = 'X';
            document.getElementById('winner').innerHTML = "Player X's turn";
        } else {
            player = 'O';
            document.getElementById('winner').innerHTML = "Player O's turn";
        }
    
}
function resetGame() {
    window.location.reload();
}

 function checkWinner() {
   if (
    cell[0].innerHTML === player && cell[1].innerHTML === player && cell[2].innerHTML === player ||
    cell[3].innerHTML === player && cell[4].innerHTML === player && cell[5].innerHTML === player ||
    cell[6].innerHTML === player && cell[7].innerHTML === player && cell[8].innerHTML === player ||
    cell[0].innerHTML === player && cell[3].innerHTML === player && cell[6].innerHTML === player ||
    cell[1].innerHTML === player && cell[4].innerHTML === player && cell[7].innerHTML === player ||
    cell[2].innerHTML === player && cell[5].innerHTML === player && cell[8].innerHTML === player ||
    cell[0].innerHTML === player && cell[4].innerHTML === player && cell[8].innerHTML === player ||
    cell[2].innerHTML === player && cell[4].innerHTML === player && cell[6].innerHTML === player
) {isGameOver = true; 
 document.getElementById('winner').innerHTML = `Player ${player} wins!`   ;
     jsConfetti.addConfetti();
    return          
}
else if ([...cell].every(c => c.innerHTML !== '')) {
        document.getElementById('winner').innerHTML = 'Draw!';
        isGameOver = true;
    }
}