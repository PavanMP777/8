const redlight = document.querySelector('.red');
const yellowlight = document.querySelector('.yellow');
const greenlight = document.querySelector('.green');

function redSignal(){
    redlight.style.backgroundColor = 'red';
    yellowlight.style.backgroundColor = 'transparent';
    greenlight.style.backgroundColor = 'transparent';
    setTimeout(yellowSignal, 2000);
}
function yellowSignal(){
    redlight.style.backgroundColor='transparent';
    yellowlight.style.backgroundColor='yellow';
    greenlight.style.backgroundColor='transparent';
    setTimeout(greenSignal, 2000);
}
function greenSignal(){
    redlight.style.backgroundColor='transparent';
    yellowlight.style.backgroundColor='transparent';
    greenlight.style.backgroundColor='green';
    setTimeout(redSignal, 2000);
}
redSignal();