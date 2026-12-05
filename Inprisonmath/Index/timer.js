
let timer;
let timeLeft = 20;

function startTimer(){

    clearInterval(timer);

    if(!gameActive) return;

    timeLeft = parseInt(
        document.getElementById('timeSelect').value
    );

    document.getElementById('hudTime')
        .innerText = timeLeft;

    timer = setInterval(()=>{

        if(!gameActive){
            clearInterval(timer);
            return;
        }

        timeLeft--;

        document.getElementById('hudTime')
            .innerText = timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            document.querySelectorAll('.answer-btn')
                .forEach(btn => btn.disabled = true);

            wrongAnswers++;

            removeScore();
            showWrongEffect();
            updateRanking();

            questionTimeout = setTimeout(()=>{

                if(gameActive){
                    generateQuestion();
                }

            },500);

        }

    },1000);

}
