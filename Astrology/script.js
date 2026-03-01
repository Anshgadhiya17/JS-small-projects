const predictions = [
  "Today is lucky day",
  "Focus on work",
  "Good news coming",
  "Be careful today",
  "New opportunity soon",
];

document.getElementById("btn").onclick = function () {
  let random = Math.floor(Math.random() * predictions.length);

  document.getElementById("result").innerText = predictions[random];
};
