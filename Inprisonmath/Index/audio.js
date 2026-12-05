let soundEnabled = true;

const menuMusic =
new Audio(
'assets/music/Menu.mp3'
);

const backgroundMusic =
new Audio(
'assets/music/background.mp3'
);

menuMusic.loop = true;

backgroundMusic.loop = true;

menuMusic.volume = 0.30;

backgroundMusic.volume = 0.25;

function startMusic(){

    if(!soundEnabled) return;

    menuMusic.pause();
    menuMusic.currentTime = 0;

    const savedVolume =
        localStorage.getItem('inprisonVolume');

    backgroundMusic.volume =
        savedVolume !== null
        ? Number(savedVolume) / 100
        : 0.25;

    backgroundMusic.play()
        .catch(()=>{});

}
function stopMenuMusic(){

menuMusic.pause();

menuMusic.currentTime = 0;

}

function startMusic(){

if(!soundEnabled) return;

menuMusic.pause();

menuMusic.currentTime = 0;

backgroundMusic.volume = 0;

backgroundMusic.play()
.catch(()=>{});

let fade = setInterval(()=>{

if(backgroundMusic.volume < 0.25){

backgroundMusic.volume += 0.05;

}
else{

clearInterval(fade);

}

},150);

}

function stopMusic(){

backgroundMusic.pause();

backgroundMusic.currentTime = 0;

}

function playBeep(freq,duration){

if(!soundEnabled) return;

const ctx =
new(
window.AudioContext ||
window.webkitAudioContext
)();

const osc =
ctx.createOscillator();

const gain =
ctx.createGain();

osc.connect(gain);

gain.connect(
ctx.destination
);

osc.frequency.value =
freq;

gain.gain.value =
0.06;

osc.start();

setTimeout(()=>{

osc.stop();

ctx.close();

},duration);

}

function playClick(){

playBeep(
500,
80
);

}

function playCorrect(){

playBeep(
900,
150
);

}

function playWrong(){

playBeep(
180,
220
);

}

function toggleSound(){

soundEnabled =
!soundEnabled;

localStorage.setItem(
'inprisonSoundEnabled',
soundEnabled
);

if(soundEnabled){

startMenuMusic();

}
else{

menuMusic.pause();

backgroundMusic.pause();

}

document.getElementById(
'soundBtn'
).innerText =

soundEnabled ?

'🔊 Som ligado'

:

'🔇 Som desligado';

}

function enableMenuMusic(){

startMenuMusic();

}

function changeVolume(value){

const volume =
value / 100;

menuMusic.volume = volume;
backgroundMusic.volume = volume;

localStorage.setItem(
'inprisonVolume',
value
);

}

window.addEventListener('load',()=>{

const savedSound =
localStorage.getItem('inprisonSoundEnabled');

if(savedSound === 'false'){

soundEnabled = false;

const soundBtn =
document.getElementById('soundBtn');

if(soundBtn){

soundBtn.innerText =
'🔇 Som desligado';

}

}

const savedVolume =
localStorage.getItem('inprisonVolume');

if(savedVolume){

const volumeControl =
document.getElementById('volumeControl');

if(volumeControl){

volumeControl.value = savedVolume;

}

changeVolume(savedVolume);

}

});
