let timer1 = 0;
let timer2 = 0;
let timer3 = 0;
let timer4 = 0;
let intervalId = null;
let activeTimer = null;

const formatTime = (time) => {
    const hours = Math.floor(time / 360000);
    const minutes = Math.floor((time % 360000) / 6000);
    const seconds = Math.floor((time % 6000) / 100);
    const hundredths = time % 100;   
    return `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}:${hundredths.toString().padStart(2,'0')}`;
};

const setTimer = () => {
    document.getElementById('timer1').innerText = formatTime(timer1);
    document.getElementById('timer2').innerText = formatTime(timer2);
    document.getElementById('timer3').innerText = formatTime(timer3);
    document.getElementById('timer4').innerText = formatTime(timer4);
};

const startTimer = (type) => {
    clearInterval(intervalId);
    intervalId = setInterval(() => {
        if(type === "horizontal"){
            timer1 += 1;
            timer2 += 1;    
        } 
        else{
            timer3 += 1;
            timer4 += 1;
        };
        setTimer();
    }, 10);
    activeTimer = type;

    const button = document.getElementById('power');
    if(button) {
        button.innerHTML = '<i class="fa-solid fa-arrow-right-arrow-left"></i>';
        button.setAttribute('action', 'trade');
    }
};

const stopTimer = () => {
    clearInterval(intervalId);
    intervalId = null;
};

const togglePower = () => {
    const button = document.getElementById('power');
    const action = button.getAttribute('action');

    if(action === "start") {
        startTimer("horizontal");
    } else if(action === "trade") {
        if(activeTimer === "horizontal") startTimer("vertical");
        else startTimer("horizontal");
    }
};

const pauseAllTimers = () => {
    stopTimer();

    const button = document.getElementById('power');
    if (activeTimer === "horizontal") {
        activeTimer = "vertical"
    } else {
        activeTimer = "horizontal"
    }
    button.innerHTML = '<i class="fa-solid fa-play"></i>';
};

const resetTimer = (timerId) => {
    switch(timerId) {
        case 'timer1':
            timer1 = 0;
            document.getElementById('timer1').innerText = formatTime(timer1);
            break;
        case 'timer2':
            timer2 = 0;
            document.getElementById('timer2').innerText = formatTime(timer2);
            break;
        case 'timer3':
            timer3 = 0;
            document.getElementById('timer3').innerText = formatTime(timer3);
            break;
        case 'timer4':
            timer4 = 0;
            document.getElementById('timer4').innerText = formatTime(timer4);
            break;
    }
};

document.getElementById('botaoEsquerda')?.addEventListener('click', () => resetTimer('timer1'));
document.getElementById('botaoDireita')?.addEventListener('click', () => resetTimer('timer2'));
document.getElementById('botaoCima')?.addEventListener('click', () => resetTimer('timer3'));
document.getElementById('botaoBaixo')?.addEventListener('click', () => resetTimer('timer4'));

document.getElementById('power')?.addEventListener('click', togglePower);
document.getElementById('pause')?.addEventListener('click', pauseAllTimers);