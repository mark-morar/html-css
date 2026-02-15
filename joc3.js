const container = document.getElementById('gameContainer');
const exitBtn = document.getElementById('exitBtn');

let score = 0;
let misses = 0;
const maxMisses = 3;
const totalCasute = 6;

// Generare căsuțe
const casute = [];
for (let i = 0; i < totalCasute; i++) {
    const div = document.createElement('div');
    div.classList.add('casa');
    div.dataset.index = i;
    div.innerText = '?';
    container.appendChild(div);
    casute.push(div);
}

// Alege aleatoriu căsuțele cu cadouri
const cadouri = [];
while (cadouri.length < 3) {
    const rand = Math.floor(Math.random() * totalCasute);
    if (!cadouri.includes(rand)) cadouri.push(rand);
}

// Click pe căsuță
casute.forEach(casa => {
    casa.addEventListener('click', () => {
        const index = parseInt(casa.dataset.index);
        if (casa.classList.contains('open')) return;

        casa.classList.add('open');
        if (cadouri.includes(index)) {
            casa.innerText = '🎁';
            score++;
        } else {
            casa.innerText = '❌';
            misses++;
        }

        // Verificare pierdere
        if (misses >= maxMisses) {
            endGame(false);
        } else if (score === cadouri.length) {
            endGame(true);
        }
    });
});

// Funcție final joc
function endGame(won) {
    casute.forEach(casa => {
        if (!casa.classList.contains('open')) {
            const index = parseInt(casa.dataset.index);
            casa.classList.add('open');
            casa.innerText = cadouri.includes(index) ? '🎁' : '❌';
        }
    });

    const mesaj = document.createElement('div');
    mesaj.style.fontSize = '32px';
    mesaj.style.marginTop = '20px';
    mesaj.style.fontWeight = 'bold';
    mesaj.innerText = won ? 'Ai câștigat! 🎉' : 'Ai pierdut! ❌';
    container.appendChild(mesaj);
}

// Buton ieșire
exitBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});
