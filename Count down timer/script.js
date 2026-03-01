document.getElementById("start").onclick = function () {
  let time = document.getElementById("time").value;

  let timer = setInterval(function () {
    if (time <= 0) {
      clearInterval(timer);
    }

    document.getElementById("display").innerText = time;
    time--;
  }, 1000);
};
