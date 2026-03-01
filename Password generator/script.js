const chars =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";

const btn = document.getElementById("generate");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
  let length = document.getElementById("length").value;

  let password = "";

  for (let i = 0; i < length; i++) {
    const random = Math.floor(Math.random() * chars.length);
    password += chars[random];
  }

  result.innerText = password;
});
