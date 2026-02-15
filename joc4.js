const exitBtn = document.getElementById('exitBtn');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const statusEl = document.getElementById('status');

let score = 0;
let lives = 3;
let currentQuestion = 0;

const questions = [
    {
        q: "Ce culoare are nasul renului Rudolf?",
        options: ["Roșu", "Verde", "Albastru", "Galben"],
        answer: "Roșu"
    },
    {
        q: "În ce țară a început tradiția bradului de Crăciun?",
        options: ["Germania", "Franța", "Italia", "Norvegia"],
        answer: "Germania"
    },
    {
        q: "Cum se numește bătrânul care aduce cadouri copiilor?",
        options: ["Moș Crăciun", "Moș Gerilă", "Zăpăcitorul", "Moș Ene"],
        answer: "Moș Crăciun"
    },
    {
        q: "Ce mâncare este specifică Crăciunului în multe țări?",
        options: ["Turta dulce", "Pizza", "Sushi", "Tacos"],
        answer: "Turta dulce"
    },
    {
        q: "Care este simbolul principal al Crăciunului?",
        options: ["Bradul de Crăciun", "Soarele", "Luna", "Steaua căzătoare"],
        answer: "Bradul de Crăciun"
    }
];

function showQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestion];
    questionEl.textContent = q.q;
    answersEl.innerHTML = '';

    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.addEventListener('click', () => checkAnswer(option));
        answersEl.appendChild(btn);
    });

    statusEl.textContent = `Scor: ${score} | Vieți: ${lives}`;
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
    } else {
        lives--;
    }

    if (lives <= 0) {
        endGame();
        return;
    }

    currentQuestion++;
    showQuestion();
}

function endGame() {
    questionEl.textContent = lives > 0 ? `Ai câștigat! 🎉 Scor final: ${score}` : `Ai pierdut! ❌ Scor final: ${score}`;
    answersEl.innerHTML = '';
    statusEl.textContent = '';
}

showQuestion();

exitBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});
