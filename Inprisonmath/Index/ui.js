function updateProgressBar(){

const percent =
(rounds / maxRounds) * 100;

document.getElementById(
'progressBar'
).style.width =
percent + '%';

}

function showCorrectEffect(){

document.body.style.filter =
'brightness(1.05)';

setTimeout(()=>{

document.body.style.filter =
'brightness(1)';

},150);

playCorrect();

}

function showWrongEffect(){

document.body.style.transform =
'translateX(5px)';

setTimeout(()=>{

document.body.style.transform =
'translateX(-5px)';

},80);

setTimeout(()=>{

document.body.style.transform =
'translateX(0)';

},160);

playWrong();

}

function showFinalScreen(){

document.getElementById(
'gameScreen'
).style.display='none';

document.getElementById(
'finalScreen'
).style.display='flex';

document.getElementById(
'finalPlayer'
).innerText =
`Jogador: ${player}`;

document.getElementById(
'finalScore'
).innerText =
`Pontuação final: ${points}`;

let bestScore =
localStorage.getItem('inprisonBestScore');

if(bestScore === null || points > Number(bestScore)){

localStorage.setItem('inprisonBestScore', points);

bestScore = points;

}

const totalAnswers =
correctAnswers + wrongAnswers;

let accuracy = 0;

if(totalAnswers > 0){

accuracy =
Math.round(
(correctAnswers / totalAnswers) * 100
);

}

let performance = '';

if(accuracy >= 80){

performance =
'🔥 Excelente desempenho';

}
else if(accuracy >= 50){

performance =
'⚡ Bom desempenho';

}
else{

performance =
'📘 Continue treinando';

}

let totalCorrect =

Number(
localStorage.getItem(
'inprisonCorrect'
)
) || 0;

let totalWrong =

Number(
localStorage.getItem(
'inprisonWrong'
)
) || 0;

totalCorrect +=
correctAnswers;

totalWrong +=
wrongAnswers;

localStorage.setItem(
'inprisonCorrect',
totalCorrect
);

localStorage.setItem(
'inprisonWrong',
totalWrong
);

const gamesPlayed =

localStorage.getItem(
'inprisonGames'
) || 0;

document.getElementById(
'finalPerformance'
).innerHTML = `

${performance}

<br><br>

✅ Acertos:

${correctAnswers}

<br>

❌ Erros:

${wrongAnswers}

<br>

🎯 Aproveitamento:

${accuracy}%

<br>

🔢 Rodadas:

${rounds}

<br>

🏅 Recorde:

${bestScore}

<br><br>

📊 ESTATÍSTICAS

<br>

🎮 Partidas:

${gamesPlayed}

<br>

🧠 Acertos totais:

${totalCorrect}

<br>

📘 Erros totais:

${totalWrong}

`;

showAchievements(accuracy, bestScore);

}

function restartGame(){

stopMusic();

location.reload();

}

function toggleSettings(){

const panel =
document.getElementById(
'settingsPanel'
);

if(
panel.style.display ===
'grid'
){

panel.style.display =
'none';

}
else{

panel.style.display =
'grid';

}

}

function enableDarkMode(){

document.body.classList
.remove('light');

}

function enableLightMode(){

document.body.classList
.add('light');

}

function goToMenu(){

const confirmExit =
confirm('Tem certeza que deseja voltar ao menu? Seu progresso atual será perdido.');

if(!confirmExit){

return;

}

gameActive = false;

clearInterval(timer);
clearTimeout(questionTimeout);

questionTimeout = null;
document.getElementById('gameScreen')
.style.display='none';

document.getElementById('finalScreen')
.style.display='none';

document.getElementById('startScreen')
.style.display='block';

rounds = 0;
points = 0;
correctAnswers = 0;
wrongAnswers = 0;

document.getElementById('hudPoints')
.innerText = 0;

document.getElementById('progressBar')
.style.width = '0%';

updateRanking();

stopMusic();

startMenuMusic();
}

function showAchievements(accuracy, bestScore){


const summary = document.getElementById(
    'teacherSummary'
);

summary.textContent = '';

const heading = document.createElement('strong');

heading.textContent = 'Resumo para o professor:';

summary.appendChild(heading);

summary.appendChild(
    document.createElement('br')
);

summary.appendChild(
    document.createTextNode(
        `O aluno ${player} finalizou a partida com ` +
        `${points} pontos, ${correctAnswers} acertos, ` +
        `${wrongAnswers} erros e aproveitamento de ${accuracy}%.`
    )
);


const box =
document.getElementById('achievementsBox');

box.innerHTML = '';

let achievements = [];

if(correctAnswers >= 1){
achievements.push('🎯 Primeira resposta correta');
}

if(accuracy >= 80){
achievements.push('🔥 Alto desempenho');
}

if(points >= Number(bestScore)){
achievements.push('🏆 Novo recorde pessoal');
}

if(correctAnswers >= 10){
achievements.push('🧠 Mestre da rodada');
}

achievements.forEach(item=>{

const div =
document.createElement('div');

div.className = 'achievement';

div.innerText = item;

box.appendChild(div);

});

}

function clearPlayerData(){

const confirmClear =
confirm('Tem certeza que deseja apagar nome, recorde e estatísticas salvas?');

if(!confirmClear){
return;
}

localStorage.removeItem('inprisonPlayerName');
localStorage.removeItem('inprisonBestScore');
localStorage.removeItem('inprisonGames');
localStorage.removeItem('inprisonCorrect');
localStorage.removeItem('inprisonWrong');

document.getElementById('playerName').value = '';

alert('Dados apagados com sucesso!');

}

function copyResult(){

const resultText =
`
INPRISONMATH - RESULTADO DA PARTIDA

Aluno: ${player}
Pontuação: ${points}
Acertos: ${correctAnswers}
Erros: ${wrongAnswers}
Rodadas: ${rounds}
`;

navigator.clipboard.writeText(resultText);

alert('Resultado copiado com sucesso!');

}

function downloadResult(){

const resultText =

`

INPRISONMATH
RELATÓRIO DA PARTIDA

Aluno:

${player}

Pontuação:

${points}

Acertos:

${correctAnswers}

Erros:

${wrongAnswers}

Aproveitamento:

${Math.round(
(correctAnswers /
(correctAnswers + wrongAnswers || 1))
*100
)}%

Rodadas:

${rounds}

`;

const blob =

new Blob(
[resultText],
{
type:'text/plain'
}
);

const link =

document.createElement(
'a'
);

link.href =
URL.createObjectURL(
blob
);

link.download =

`resultado_${player}.txt`;

link.click();

}
