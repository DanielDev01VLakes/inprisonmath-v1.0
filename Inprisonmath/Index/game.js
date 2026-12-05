let player = '';
let currentAnswer = 0;
let rounds = 0;
let maxRounds = 15;
let correctAnswers = 0;
let wrongAnswers = 0;

function startGame(){

function startGame(){

    player = document
        .getElementById('playerName')
        .value.trim();

    if(player === ''){
        alert('Digite seu nome...');
        return;
    }

    localStorage.setItem(
        'inprisonPlayerName', player
    );

    let gamesPlayed = Number(
        localStorage.getItem('inprisonGames')
    ) || 0;

    gamesPlayed++;

    localStorage.setItem(
        'inprisonGames', gamesPlayed
    );

}

player =
document.getElementById('playerName').value;

localStorage.setItem('inprisonPlayerName', player);

let gamesPlayed =
Number(
localStorage.getItem(
'inprisonGames'
)
) || 0;

gamesPlayed++;

localStorage.setItem(
'inprisonGames',
gamesPlayed
);

if(player.trim() === ''){

alert('👇 Digite seu nome...');
return;

}

document.getElementById('startScreen')
.style.display = 'none';

document.getElementById('gameScreen')
.style.display = 'block';

document.getElementById('hudPlayer')
.innerText = player;

rounds = 0;

points = 0;

correctAnswers = 0;

wrongAnswers = 0;

document.getElementById('hudPoints')
.innerText = points;

updateRanking();

generateQuestion();

stopMenuMusic();

startMusic();

}

function generateQuestion(){

if(rounds >= maxRounds){

clearInterval(timer);

showFinalScreen();

return;

}

rounds++;

updateProgressBar();

let difficulty =
document.getElementById('difficulty').value;

let apples;
let friends;

if(difficulty === 'easy'){

apples =
Math.floor(Math.random() * 20) + 1;

friends =
Math.floor(Math.random() * 5) + 1;

}
else if(difficulty === 'medium'){

apples =
Math.floor(Math.random() * 50) + 10;

friends =
Math.floor(Math.random() * 8) + 2;

}
else{

apples =
Math.floor(Math.random() * 100) + 20;

friends =
Math.floor(Math.random() * 10) + 2;

}

currentAnswer =
parseFloat(
(apples / friends).toFixed(2)
);

document.getElementById(
'questionBox'
).classList.remove(
'fade-question'
);

void document.getElementById(
'questionBox'
).offsetWidth;

document.getElementById(
'questionBox'
).classList.add(
'fade-question'
);

document.getElementById('questionBox')
.innerHTML = `



Pedro has
<span style="color:#ff8c00">
${apples}
</span>

apples and shares with

<span style="color:#38bdf8">
${friends}
</span>

friends.

<br><br>

How many apples will each friend receive?

`;

let options = [

currentAnswer,

parseFloat(
(currentAnswer + 2).toFixed(2)
),

parseFloat(
(currentAnswer - 1).toFixed(2)
),

parseFloat(
(currentAnswer + 4).toFixed(2)
)

];

options =
shuffle(options);

const answersBox =
document.getElementById('answersBox');

answersBox.innerHTML = '';

options.forEach(option=>{

const btn =
document.createElement('button');

btn.className =
'answer-btn';

btn.innerText =
option;

btn.onclick = ()=>{

playClick();

checkAnswer(option, btn);

};

answersBox.appendChild(btn);

});

startTimer();

}

function checkAnswer(answer, clickedButton){

clearInterval(timer);

const buttons =
document.querySelectorAll('.answer-btn');

buttons.forEach(btn=>{

btn.disabled = true;

if(Number(btn.innerText) === currentAnswer){

btn.classList.add('correct');

}

});

if(answer === currentAnswer){

correctAnswers++;

clickedButton.classList.add('correct');

addScore(timeLeft);

showCorrectEffect();

}
else{

wrongAnswers++;

clickedButton.classList.add('wrong');

removeScore();

showWrongEffect();

}

updateRanking();

setTimeout(()=>{

generateQuestion();

},1000);

}

function shuffle(array){

for(
let i = array.length - 1;
i > 0;
i--
){

const j =
Math.floor(
Math.random() * (i + 1)
);

[
array[i],
array[j]
] =
[
array[j],
array[i]
];

}

return array;

}

window.onload = function(){

const savedName =
localStorage.getItem('inprisonPlayerName');

if(savedName){

document.getElementById('playerName')
.value = savedName;

}

};
