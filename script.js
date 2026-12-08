

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

//Add a task
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task.");
    taskInput.focus();
    return;
  }

  taskList.appendChild(createTaskItem(text));
  taskInput.value = "";
  taskInput.focus();
}

//Build one task
function createTaskItem(text) {
  const li = document.createElement("li");
  li.className = "task-item";
 
// Clicking the Add button adds a task
addTaskBtn.addEventListener("click", function (event) {
  event.preventDefault();
  addTask();
});

}
