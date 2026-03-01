document.getElementById("calc").onclick = function () {
  let income = document.getElementById("income").value;
  let tax = 0;

  if (income <= 250000) tax = 0;
  else if (income <= 500000) tax = income * 0.05;
  else if (income <= 1000000) tax = income * 0.1;
  else tax = income * 0.15;

  document.getElementById("tax").innerText = "Tax : ₹ " + tax;
};
