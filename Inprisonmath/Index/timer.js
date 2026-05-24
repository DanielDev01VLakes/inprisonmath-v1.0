let timer;
let timeLeft = 20;

function startTimer(){

clearInterval(timer);

timeLeft =
parseInt(
document.getElementById('timeSelect').value
);

document.getElementById('hudTime')
.innerText = timeLeft;

timer = setInterval(()=>{

timeLeft--;

document.getElementById('hudTime')
.innerText = timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

removeScore();

showWrongEffect();

updateRanking();

setTimeout(()=>{

generateQuestion();

},500);

}

},1000);

}