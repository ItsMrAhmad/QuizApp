const questions = [
    {
        question: "Which language is used to style a website?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Java", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which language makes a website interactive?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: true },
            { text: "CSS", correct: false },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<a>", correct: true },
            { text: "<img>", correct: false },
            { text: "<div>", correct: false },
            { text: "<table>", correct: false }
        ]
    },
    {
        question: "Which company originally developed JavaScript?",
        answers: [
            { text: "Google", correct: false },
            { text: "Microsoft", correct: false },
            { text: "Netscape", correct: true },
            { text: "Apple", correct: false }
        ]
    },
    {
        question: "Which keyword is used to declare a variable?",
        answers: [
            { text: "let", correct: true },
            { text: "print", correct: false },
            { text: "echo", correct: false },
            { text: "input", correct: false }
        ]
    }
];

let question = document.getElementById("question");
let answerButtons = document.getElementById("answerButtons");
let nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;
let score = 0;

startQuiz();

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    nextBtn.innerText = "Next";
    showQuestion();
}

function showQuestion() {

    resetState();

    let current = questions[currentQuestion];

    question.innerText =
        (currentQuestion + 1) + ". " + current.question;

    current.answers.forEach(function (answer) {

        let button = document.createElement("button");

        // Use textContent so HTML tags show correctly
        button.textContent = answer.text;

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });

}

function resetState() {

    nextBtn.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }

}

function selectAnswer(event) {

    let selectedButton = event.target;

    let correct = selectedButton.dataset.correct === "true";

    if (correct) {

        selectedButton.classList.add("correct");
        score++;

    } else {

        selectedButton.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(function (button) {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;

    });

    nextBtn.style.display = "block";

}

nextBtn.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showScore();

    }

});

function showScore() {

    resetState();

    question.innerText =
        "Quiz Finished!\n\nYour Score: " +
        score +
        " / " +
        questions.length;

    nextBtn.innerText = "Play Again";
    nextBtn.style.display = "block";

}

nextBtn.addEventListener("click", function () {

    if (currentQuestion >= questions.length) {
        startQuiz();
    }

});