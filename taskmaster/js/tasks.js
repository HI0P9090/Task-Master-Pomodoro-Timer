/*TASKS*/
const input = $("task-input");
const list = $("task-list");
let tasks = [];

function updateStats() {
  const done = tasks.filter(function (t) { return t.done; }).length;
  $("count").textContent = tasks.length ? done + " of " + tasks.length + " done" : "";
  $("bar-fill").style.width = tasks.length ? (done / tasks.length * 100) + "%" : "0%";
  $("empty").style.display = tasks.length ? "none" : "block";
}

function createItem(task) {
  const li = document.createElement("li");
  li.className = "enter";

  const check = document.createElement("input");
  check.type = "checkbox";
  check.className = "check";
  check.setAttribute("aria-label", "Mark done: " + task.text);
  check.addEventListener("change", function () {
    task.done = check.checked;
    li.classList.toggle("done", task.done);
    if (task.done) playCheck();
    updateStats();
  });

  const label = document.createElement("span");
  label.className = "text";
  label.textContent = task.text;

  const del = document.createElement("button");
  del.className = "del";
  del.textContent = "×";
  del.setAttribute("aria-label", "Delete task: " + task.text);
  del.addEventListener("click", function () {
    playDelete();
    li.classList.remove("enter");
    li.classList.add("leaving");
    li.addEventListener("animationend", function () {
      tasks = tasks.filter(function (t) { return t !== task; });
      li.remove();
      updateStats();
    }, { once: true });
  });

  li.append(check, label, del);
  return li;
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;
  const task = { text: text, done: false };
  tasks.push(task);
  list.appendChild(createItem(task));
  input.value = "";
  input.focus();
  playAdd();
  updateStats();
}

$("add-btn").addEventListener("click", addTask);
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});

showTime();
setRing(1);
updateStats();
