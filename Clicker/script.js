let count = 0;

document.getElementById("click").onclick = function () {
  count++;

  document.getElementById("count").innerText = count;
};
