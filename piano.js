let canvas = document.getElementById("pianoCanvas");
let ctx = canvas.getContext("2d");

const pianoKeys = [
    { note: 'C', key: 'A', x: 0, width: 100, color: 'white', sound: 'c3.mp3' },
    { note: 'D', key: 'S', x: 100, width: 100, color: 'white', sound: 'd3.mp3' },
    { note: 'E', key: 'D', x: 200, width: 100, color: 'white', sound: 'e3.mp3' },
    { note: 'F', key: 'F', x: 300, width: 100, color: 'white', sound: 'f3.mp3' },
    { note: 'G', key: 'G', x: 400, width: 100, color: 'white', sound: 'g3.mp3' },
    { note: 'A', key: 'H', x: 500, width: 100, color: 'white', sound: 'a3.mp3' },
    { note: 'B', key: 'J', x: 600, width: 100, color: 'white', sound: 'b3.mp3' },
    { note: 'C2', key: 'K', x: 700, width: 100, color:'white', sound: 'c3.mp3' },
    { note: 'C#', key: 'W', x: 75,  width: 50, color: 'black', sound: 'C#.mp3' },
    { note: 'D#', key: 'E', x: 175, width: 50, color: 'black', sound: 'D#.mp3' },
    { note: 'F#', key: 'T', x: 375, width: 50, color: 'black', sound: 'F#.mp3' },
    { note: 'G#', key: 'Y', x: 475, width: 50, color: 'black', sound: 'G#.mp3' },
    { note: 'A#', key: 'U', x: 575, width: 50, color: 'black', sound: 'A#.mp3' }
];

function drawPiano() {
    pianoKeys.forEach(key => {
        ctx.fillStyle = key.color;
        ctx.fillRect(key.x, 0, key.width, 300);
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.strokeRect(key.x, 0, key.width, 300);
    });
}

function playSound(soundFile) {
    const audio = new Audio(soundFile);
    audio.play();
}

function getKeyByPosition(x) {
    return pianoKeys.find(key => x >= key.x && x <= key.x + key.width);
}

canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const key = getKeyByPosition(x);
    if (key) {
        playSound(key.sound);
        highlightKey(key.x, key.width);
    }
});

window.addEventListener('keydown', (e) => {
    const key = pianoKeys.find(k => k.key.toLowerCase() === e.key.toLowerCase());
    if (key) {
        playSound(key.sound);
        highlightKey(key.x, key.width);
    }
});

function highlightKey(x, width) {
    ctx.fillStyle = 'yellow';
    ctx.fillRect(x, 0, width, 300);
    setTimeout(() => {
        drawPiano();
    }, 200);
}

drawPiano();