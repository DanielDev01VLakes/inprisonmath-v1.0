function updateRanking(){

const rankingList =
document.getElementById('rankingList');

let rankTitle = '🥉 Iniciante';

if(points >= 800){

rankTitle = '🥇 Elite Inprison';

}
else if(points >= 500){

rankTitle = '🥈 Avançado';

}
else if(points >= 250){

rankTitle = '🏅 Aprendiz';

}

rankingList.innerHTML = `
<div class="rank-item">
<strong>${rankTitle}</strong>
<br>
${player || 'Jogador'} — ${points} pontos
</div>
`;

}