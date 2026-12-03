
"use strict";

// 5 TA MANTIQIY SAVOL
const questions = [
    {
        category: "🔢 SONLAR KETMA-KETLIGI",
        icon: "🔢",
        question: "Keyingi sonni toping:",
        sequence: "2, 4, 8, 16, ?",
        answers: ["24", "30", "32", "36"],
        correct: 2,
        hint: "Har bir sonni 2 ga ko'paytiring.",
        explanation: "16 × 2 = 32."
    },
    {
        category: "🧠 MANTIQIY SAVOL",
        icon: "🤔",
        question: "3 ta aka-ukaning bitta umumiy singlisi bor. Oilada nechta farzand bor?",
        sequence: "",
        answers: ["3 ta", "4 ta", "6 ta", "7 ta"],
        correct: 1,
        hint: "Ularning singlisi bitta.",
        explanation: "3 ta aka-uka va 1 ta singil = 4 ta."
    },
    {
        category: "🔢 SONLAR KETMA-KETLIGI",
        icon: "🔢",
        question: "Keyingi sonni toping:",
        sequence: "1, 4, 9, 16, 25, ?",
        answers: ["30", "32", "36", "49"],
        correct: 2,
        hint: "Har bir son natural sonning kvadrati.",
        explanation: "6 × 6 = 36."
    },
    {
        category: "🧩 MANTIQIY TOPISHMOQ",
        icon: "💡",
        question: "Qancha ko'p qazisangiz, u shuncha kattalashadi. Bu nima?",
        sequence: "",
        answers: ["Pul", "Chuqur", "Bilim", "Vaqt"],
        correct: 1,
        hint: "Yer bilan bog'liq.",
        explanation: "Chuqur qancha ko'p qazilsa, shuncha kattalashadi."
    },
    {
        category: "🏆 YAKUNIY SINOV",
        icon: "👑",
        question: "5 ta mashina 5 daqiqada 5 ta mahsulot ishlab chiqaradi. 100 ta mashina 100 ta mahsulotni necha daqiqada ishlab chiqaradi?",
        sequence: "",
        answers: ["5 daqiqa", "20 daqiqa", "50 daqiqa", "100 daqiqa"],
        correct: 0,
        hint: "Har bir mashina 5 daqiqada bitta mahsulot ishlab chiqaradi.",
        explanation: "Barcha mashinalar parallel ishlaydi. Javob 5 daqiqa."
    }
];

// O'YIN O'ZGARUVCHILARI
let current = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let answered = false;

// ELEMENTLARNI QISQA YOZISH
const $ = id => document.getElementById(id);

// OYNANI ALMASHTIRISH
function showScreen(id) {
    ["start", "game", "result"].forEach(name => {
        $(name).classList.remove("active");
    });

    $(id).classList.add("active");
}

// O'YINNI BOSHLASH
function startGame() {
    current = 0;
    score = 0;
    correct = 0;
    wrong = 0;
    answered = false;

    showScreen("game");
    loadQuestion();
}

// SAVOLNI YUKLASH
function loadQuestion() {
    const q = questions[current];

    answered = false;

    $("score").textContent = score;
    $("level").textContent = (current + 1) + "/5";
    $("correctCount").textContent = correct;

    $("category").textContent = q.category;
    $("icon").textContent = q.icon;
    $("question").textContent = q.question;
    $("sequence").textContent = q.sequence;

    $("feedback").textContent = "";
    $("feedback").className = "";
    $("hint-text").textContent = "";

    $("hint").disabled = false;
    $("hint").textContent = "💡 YORDAM";

    $("next").disabled = true;
    $("next").textContent =
        current === 4 ? "NATIJANI KO'RISH ➜" : "KEYINGI ➜";

    $("progress").style.width =
        (current / questions.length * 100) + "%";

    $("answers").innerHTML = "";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");

        btn.className = "answer";
        btn.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        btn.addEventListener("click", () => {
            checkAnswer(index);
        });

        $("answers").appendChild(btn);
    });
}

// JAVOBNI TEKSHIRISH
function checkAnswer(index) {
    if (answered) return;

    answered = true;

    const q = questions[current];
    const buttons = $("answers").querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);

    if (index === q.correct) {
        score += 10;
        correct++;

        buttons[index].classList.add("correct");

        $("feedback").textContent =
            "🎉 BARAKALLA! TO'G'RI JAVOB! +10 BALL";

        $("feedback").className = "success";

    } else {
        wrong++;

        buttons[index].classList.add("wrong");
        buttons[q.correct].classList.add("correct");

        $("feedback").textContent =
            "❌ NOTO'G'RI! " + q.explanation;

        $("feedback").className = "error";
    }

    $("score").textContent = score;
    $("correctCount").textContent = correct;

    $("next").disabled = false;
    $("hint").disabled = true;

    $("progress").style.width =
        ((current + 1) / questions.length * 100) + "%";
}

// YORDAM TUGMASI
function showHint() {
    if (answered) return;

    $("hint-text").textContent =
        "💡 MASLAHAT: " + questions[current].hint;

    $("hint").disabled = true;
    $("hint").textContent = "✓ YORDAM OLINDI";
}

// KEYINGI SAVOL
function nextQuestion() {
    if (!answered) return;

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// YAKUNIY NATIJALAR
function showResults() {
    showScreen("result");

    const percentage = Math.round(correct / 5 * 100);

    $("finalScore").textContent = score;
    $("finalCorrect").textContent =
        correct + " / 5 ta to'g'ri javob";

    $("right").textContent = correct;
    $("wrong").textContent = wrong;
    $("percent").textContent = percentage + "%";

    if (percentage === 100) {
        $("resultIcon").textContent = "🏆";
        $("resultTitle").textContent = "SIZ DAHOSIZ!";
        $("resultDescription").textContent =
            "Barcha savollarga to'g'ri javob berdingiz!";

    } else if (percentage >= 60) {
        $("resultIcon").textContent = "🥇";
        $("resultTitle").textContent = "BARAKALLA!";
        $("resultDescription").textContent =
            "Juda yaxshi natija!";

    } else if (percentage >= 40) {
        $("resultIcon").textContent = "🥈";
        $("resultTitle").textContent = "YAXSHI!";
        $("resultDescription").textContent =
            "Yana mashq qiling va yuqori natijaga erishing!";

    } else {
        $("resultIcon").textContent = "💪";
        $("resultTitle").textContent = "YANA URINIB KO'RING!";
        $("resultDescription").textContent =
            "Taslim bo'lmang! Siz uddalaysiz!";
    }
}

// BARCHA TUGMALARNI ISHLATISH
document.addEventListener("DOMContentLoaded", function() {
    $("startBtn").addEventListener("click", startGame);
    $("hint").addEventListener("click", showHint);
    $("next").addEventListener("click", nextQuestion);
    $("restartBtn").addEventListener("click", startGame);
});
