const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
  const love = Math.floor(Math.random() * 101);

  result.textContent = "Love Score : " + love + "%";
});
