const quotes = [
  "Dream big.",
  "Stay curious.",
  "Keep going.",
  "Make it happen.",
  "Believe in yourself.",
  "Small steps matter.",
  "Progress over perfection.",
  "Focus and win.",
  "Do it today.",
  "Create your future.",
  "Stay positive.",
  "Work in silence.",
  "Be consistent.",
  "Think different.",
  "Learn every day.",
  "Action beats fear.",
  "Start now.",
  "Stay humble.",
  "Keep improving.",
  "Never give up."
];

const btn = document.querySelector('button');
const content = document.querySelector('h1');

btn.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*20);

    content.innerText= quotes[index];
})