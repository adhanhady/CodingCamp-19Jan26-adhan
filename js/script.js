let todos = [];
let currentFilter = "all";

function addTodo() {
  const todoInput = document.getElementById("todo-input").value;
  const todoDate = document.getElementById("todo-date").value;
  const todoTime = document.getElementById("todo-time").value;

  if (!todoInput || !todoDate || !todoTime) {
    alert("Please enter data");
    return;
  }

  todos.push({
    text: todoInput,
    date: todoDate,
    time: todoTime,
    completed: false,
  });

  document.getElementById("todo-input").value = "";
  document.getElementById("todo-date").value = "";
  document.getElementById("todo-time").value = "";

  renderTodos();
}

function renderTodos() {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";

  let data = todos.map((todo, index) => ({ ...todo, index }));

  if (currentFilter === "active") {
    data = data.filter((todo) => !todo.completed);
  }

  if (currentFilter === "completed") {
    data = data.filter((todo) => todo.completed);
  }

  if (data.length === 0) {
    todoList.innerHTML = "<li class='text-gray-400'>No todos found</li>";
    return;
  }

  data.forEach((todo) => {
    todoList.innerHTML += `
      <li class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 mb-2 border rounded
        ${todo.completed ? "bg-green-100 opacity-70" : ""}">
        <div class="flex items-center gap-3">
          <input
            type="checkbox"
            ${todo.completed ? "checked" : ""}
            onclick="toggleComplete(${todo.index})"
          />
          <span class="${todo.completed ? "line-through text-gray-400" : ""}">
            ${todo.text}
          </span>
        </div>
        <span class="text-sm text-gray-500">
          ${todo.date} ${todo.time}
        </span>
      </li>
    `;
  });
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function filterStatus(status) {
  currentFilter = status;
  renderTodos();
}

function deleteTodo() {
  todos = [];
  renderTodos();
}

function toggleFilterMenu() {
  document.getElementById("filter-menu").classList.toggle("hidden");
}
