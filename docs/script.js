// ---------- Кубик 1: вліво-вниз-вправо-вгору ----------
const cube1 = document.getElementById('cube1');
const frame1 = cube1.parentElement; // беремо рамку
const frameSize1 = frame1.clientWidth; // ширина рамки
const cubeSize1 = cube1.clientWidth;

let pos1 = { top: (frameSize1 - cubeSize1) / 2, left: (frameSize1 - cubeSize1) / 2 };
let state1 = 0; // 0: вліво, 1: вниз, 2: вправо, 3: вверх

function moveCube1() {
    switch(state1) {
        case 0: pos1.left = 0; break;                        // Вліво
        case 1: pos1.top = frameSize1 - cubeSize1; break;   // Вниз
        case 2: pos1.left = frameSize1 - cubeSize1; break;  // Вправо
        case 3: pos1.top = 0; break;                        // Вгору
    }

    cube1.style.left = pos1.left + 'px';
    cube1.style.top = pos1.top + 'px';

    state1 = (state1 + 1) % 4;
}

// ---------- Кубик 2: рух по колу ----------
const cube2 = document.getElementById('cube2');
const frame2 = cube2.parentElement;
const frameSize2 = frame2.clientWidth;
const cubeSize2 = cube2.clientWidth;
const radius = (frameSize2 - cubeSize2) / 2; // радіус кола, щоб не виходити за рамку

let angle = 0;
let clockwise = true; // напрямок руху

function moveCube2() {
    const center = { top: radius, left: radius }; // центр кола по рамці

    // Змінюємо кут
    angle += clockwise ? 45 : -45;

    // Конвертуємо градуси у радіани
    const rad = angle * Math.PI / 180;

    // Обчислюємо нову позицію
    cube2.style.left = (center.left + radius * Math.cos(rad)) + 'px';
    cube2.style.top = (center.top + radius * Math.sin(rad)) + 'px';

    // Після одного повного кола змінюємо напрямок
    if (Math.abs(angle) % 360 === 0) clockwise = !clockwise;
}

