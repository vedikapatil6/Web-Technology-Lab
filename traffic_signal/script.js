const redLight = document.getElementById('red-light');
const yellowLight = document.getElementById('yellow-light');
const greenLight = document.getElementById('green-light');
const btnAuto = document.getElementById('btn-auto');
const btnStop = document.getElementById('btn-stop');

let activeTimeout = null;

function clearLights() {
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
}

function runSequence() {
    clearLights();
    redLight.classList.add('active');
    activeTimeout = setTimeout(() => {
        clearLights();
        greenLight.classList.add('active');
        activeTimeout = setTimeout(() => {
            clearLights();
            yellowLight.classList.add('active');
            activeTimeout = setTimeout(runSequence, 2000);
        }, 4000);
    }, 4000);
}

function startAutoMode() {
    if (activeTimeout) return;
    runSequence();
}

function stopMode() {
    if (activeTimeout) {
        clearTimeout(activeTimeout);
        activeTimeout = null;
    }
    clearLights();
}

btnAuto.addEventListener('click', startAutoMode);
btnStop.addEventListener('click', stopMode);

startAutoMode();
