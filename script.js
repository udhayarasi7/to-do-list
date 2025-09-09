const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

addTaskButton.addEventListener("click", addTask);

function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");

  // checkbox
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", updateCount);

  // task text
  let span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("task-text");

  // delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => {
    li.remove();
    updateCount();
  };

  // edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.onclick = () => {
    let newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask;
    }
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  li.appendChild(editBtn);

  taskList.appendChild(li);
  taskInput.value = "";

  updateCount();
}

function updateCount() {
  let tasks = taskList.querySelectorAll("li");
  let completed = 0, uncompleted = 0;

  tasks.forEach(li => {
    let checkbox = li.querySelector("input[type=checkbox]");
    let span = li.querySelector("span");

    if (checkbox.checked) {
      completed++;
      li.classList.add("completed");
    } else {
      uncompleted++;
      li.classList.remove("completed");
    }
  });

  taskCount.textContent = `Completed: ${completed} | Uncompleted: ${uncompleted}`;
}
