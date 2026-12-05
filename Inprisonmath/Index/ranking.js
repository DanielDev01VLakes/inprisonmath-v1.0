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

    rankingList.innerHTML = '';

    const item = document.createElement('div');
    item.className = 'rank-item';

    const title = document.createElement('strong');
    title.textContent = rankTitle;

    const playerInfo = document.createElement('span');

    playerInfo.textContent =
        `${player || 'Jogador'} — ${points} pontos`;

    item.appendChild(title);
    item.appendChild(document.createElement('br'));
    item.appendChild(playerInfo);

    rankingList.appendChild(item);
}
