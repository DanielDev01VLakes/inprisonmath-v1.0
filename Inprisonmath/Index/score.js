let points = 0;

function addScore(timeLeft){

const earned =
timeLeft * 10;

points += earned;

document.getElementById('hudPoints')
.innerText = points;

}

function removeScore(){

points -= 50;

if(points < 0){

points = 0;

}

document.getElementById('hudPoints')
.innerText = points;

}