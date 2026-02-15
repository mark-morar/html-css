const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let score = 0;
let misses = 0;
const maxMisses = 5;

const player = { x: 400, y: 550, width: 50, height: 50 };
const balls = [];
const targets = [];

// Generare ținte
for (let i = 0; i < 5; i++) {
    targets.push({
        x: 100 + i * 140,
        y: 100,
        width: 50,
        height: 50,
        speed: 2 + Math.random() * 2,
        dir: 1
    });
}

// Ascultă click pentru aruncare
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    balls.push({ x: player.x + player.width / 2 - 5, y: player.y, width: 10, height: 10, speed: 6 });
});

// Mișcare player cu mouse
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left - player.width / 2;
});

// Ieșire joc
document.getElementById('exitBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
});

// Update joc
function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenare player
    ctx.fillStyle = 'red';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Update bile
    balls.forEach((ball, bIndex) => {
        ball.y -= ball.speed;
        ctx.fillStyle = 'gold';
        ctx.fillRect(ball.x, ball.y, ball.width, ball.height);

        // Dacă iese din canvas
        if (ball.y < 0) {
            balls.splice(bIndex, 1);
            misses++;
        }

        // Coliziune cu ținte
        targets.forEach((target, tIndex) => {
            if (
                ball.x < target.x + target.width &&
                ball.x + ball.width > target.x &&
                ball.y < target.y + target.height &&
                ball.y + ball.height > target.y
            ) {
                balls.splice(bIndex, 1);
                score++;
                target.x = Math.random() * (canvas.width - target.width);
                target.y = 50 + Math.random() * 100;
            }
        });
    });

    // Update ținte
    targets.forEach((target) => {
        target.x += target.speed * target.dir;
        if (target.x <= 0 || target.x + target.width >= canvas.width) target.dir *= -1;
        ctx.fillStyle = 'green';
        ctx.fillRect(target.x, target.y, target.width, target.height);
    });

    // Afișare scor și rateuri
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Scor: ' + score, 10, 30);
    ctx.fillText('Rateuri: ' + misses + '/' + maxMisses, 10, 60);

    // Verificare pierdere
    if (misses >= maxMisses) {
        ctx.fillStyle = 'red';
        ctx.font = '40px Arial';
        ctx.fillText('Ai pierdut! ❌', canvas.width / 2 - 120, canvas.height / 2);
    } else {
        requestAnimationFrame(update);
    }
}

update();
