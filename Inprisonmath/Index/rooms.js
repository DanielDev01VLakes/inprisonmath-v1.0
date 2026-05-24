let currentRoom = '';

function generateRoomCode(){

return Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

}

function createRoom(){

const roomCode =
generateRoomCode();

currentRoom = roomCode;

const playerName =
document.getElementById('playerName')
.value;

if(playerName === ''){

alert('Digite seu nome');

return;

}

database
.ref('rooms/' + roomCode)
.set({

host:playerName,

createdAt:Date.now()

});

database
.ref(
'rooms/' +
roomCode +
'/players/' +
playerName
)
.set({

name:playerName,
points:0

});

alert(
'Sala criada: ' + roomCode
);

startGame();

updateRanking();

}

function joinRoom(){

const roomCode =
document.getElementById('roomCode')
.value
.toUpperCase();

const playerName =
document.getElementById('playerName')
.value;

if(playerName === ''){

alert('Digite seu nome');

return;

}

database
.ref('rooms/' + roomCode)
.once('value',(snapshot)=>{

if(snapshot.exists()){

currentRoom = roomCode;

database
.ref(
'rooms/' +
roomCode +
'/players/' +
playerName
)
.set({

name:playerName,
points:0

});

alert(
'Entrou na sala!'
);

startGame();

updateRanking();

}else{

alert(
'Sala não encontrada!'
);

}

});

}

function savePlayerScore(){

if(currentRoom === '') return;

database
.ref(
'rooms/' +
currentRoom +
'/players/' +
player
)
.update({

points:points

});

}

function sendQuestionToRoom(questionData){

if(currentRoom === '') return;

database
.ref(
'rooms/' +
currentRoom +
'/gameState'
)
.set(questionData);

}

function listenRoomGame(){

if(currentRoom === '') return;

database
.ref(
'rooms/' +
currentRoom +
'/gameState'
)
.on('value',(snapshot)=>{

const data = snapshot.val();

if(!data) return;

renderRoomQuestion(data);

});

}