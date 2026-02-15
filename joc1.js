const basket = document.getElementById('basket');
const giftsContainer = document.getElementById('giftsContainer');
const scoreEl = document.getElementById('score');
const exitBtn = document.getElementById('exitBtn');

let score = 0;
let lives = 3;
let basketX = 340; // poziția inițială
basket.style.left = basketX + 'px';

// Mișcare coș cu săgeți
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') basketX -= 30;
    if (e.key === 'ArrowRight') basketX += 30;
    if (basketX < 0) basketX = 0;
    if (basketX > 680) basketX = 680; // 800 - 120 basket
    basket.style.left = basketX + 'px';
});

// Generare cadouri
function createGift() {
    const gift = document.createElement('div');
    gift.classList.add('gift');
    gift.style.left = Math.random() * 760 + 'px'; // 800 - 40
    gift.style.top = '0px';
    giftsContainer.appendChild(gift);
}

// Animare cadouri
function moveGifts() {
    const gifts = document.querySelectorAll('.gift');
    gifts.forEach(gift => {
        let top = parseInt(gift.style.top);
        top += 4; // viteză cădere
        gift.style.top = top + 'px';

        // Coliziune cu coș
        const giftLeft = parseInt(gift.style.left);
        if (
            top + 40 >= 580 && // coș top + înălțime
            giftLeft + 40 >= basketX &&
            giftLeft <= basketX + 120
        ) {
            score++;
            gift.remove();
            updateStatus();
        } else if (top > 600) {
            // Cadut jos fără prins
            lives--;
            gift.remove();
            updateStatus();
            if (lives <= 0) endGame();
        }
    });
}

// Actualizare scor și vieți
function updateStatus() {
    scoreEl.textContent = `Scor: ${score} | Vieți: ${lives}`;
}

// Sfârșit joc
function endGame() {
    alert(lives <= 0 ? `Ai pierdut! ❌ Scor final: ${score}` : `Ai câștigat! 🎉 Scor final: ${score}`);
    window.location.href = 'index.html';
}

// Buton ieșire
exitBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

// Loop joc
setInterval(moveGifts, 30);
setInterval(createGift, 1000); // un cadou pe secundă
