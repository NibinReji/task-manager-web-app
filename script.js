// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");

// Add task on Enter key
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update stats (total + completed)
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;

  document.getElementById("totalTasks").innerText = `Total: ${total}`;
  document.getElementById("completedTasks").innerText = `Completed: ${completed}`;
}

// Display tasks in UI
function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>

      <div>
        <button onclick="toggleTask(${index})" style="background:green; margin-right:5px;">
          ${task.completed ? '↺' : '✔'}
        </button>

        <button class="delete-btn" onclick="deleteTask(${index})">X</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

// Add new task
function addTask() {
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({
    text: text,
    completed: false
  });

  input.value = "";

  saveTasks();
  displayTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

// Toggle complete / undo
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

// Initial render
displayTasks();