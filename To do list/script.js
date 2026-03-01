const add = document.getElementById("add");
const list = document.getElementById("list");

add.onclick = function () {
  const task = document.getElementById("task").value;

  if (task === "") return;

  const li = document.createElement("li");

  li.textContent = task;

  li.onclick = function () {
    li.remove();
  };

  list.appendChild(li);
};
