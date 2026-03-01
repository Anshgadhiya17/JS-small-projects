const quiz = [
  {
    q: "Capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: 0,
  },
  {
    q: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: 1,
  },
  {
    q: "JS stands for?",
    options: ["Java Source", "JavaScript", "Just Script", "JScript"],
    answer: 1,
  },
];

let index = 0;
let score = 0;

const question = document.getElementById("question");
const a = document.getElementById("a");
const b = document.getElementById("b");
const c = document.getElementById("c");
const d = document.getElementById("d");

function loadQuestion() {
  const q = quiz[index];

  question.innerText = q.q;

  a.innerText = q.options[0];
  b.innerText = q.options[1];
  c.innerText = q.options[2];
  d.innerText = q.options[3];
}

loadQuestion();

document.getElementById("next").onclick = function () {
  const ans = document.querySelector('input[name="answer"]:checked');

  if (!ans) return;

  if (ans.value == quiz[index].answer) {
    score++;
  }

  index++;

  if (index < quiz.length) {
    loadQuestion();
    ans.checked = false;
  } else {
    document.querySelector(".quiz").innerHTML =
      "<h2>Your Score : " + score + "</h2>";
  }
};
