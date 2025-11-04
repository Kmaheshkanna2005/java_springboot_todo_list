const SERVER_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

// -------------------- LOGIN PAGE LOGIC --------------------
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${SERVER_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((data) => {
          throw new Error(data.message || "Login failed");
        });
      }
      return response.json();
    })
    .then((data) => {
      localStorage.setItem("token", data.token);
      alert("Login successful!");
      window.location.href = "todos.html";
    })
    .catch((error) => {
      alert(error.message);
      console.error("Login error:", error);
    });
}

// -------------------- REGISTER PAGE LOGIC --------------------
function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${SERVER_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((response) => {
      if (response.ok) {
        alert("Registered successfully! Please login.");
        window.location.href = "login.html";
      } else {
        return response.json().then((data) => {
          throw new Error(data.message || "Registration failed");
        });
      }
    })
    .catch((error) => {
      alert(error.message);
      console.error("Registration error:", error);
    });
}

// -------------------- TODOS PAGE LOGIC --------------------
function createTodoCard(todo) {
  const card = document.createElement("div");
  card.className = "todo-card";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.isCompleted;

  checkbox.addEventListener("change", function () {
    const updatedTodo = { ...todo, isCompleted: checkbox.checked };
    updateTodoStatus(updatedTodo);
  });

  const span = document.createElement("span");
  span.textContent = todo.title;

  if (todo.isCompleted) {
    span.style.textDecoration = "line-through";
    span.style.color = "#aaa";
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  deleteBtn.onclick = function () {
    deleteTodo(todo.id);
  };

  card.appendChild(checkbox);
  card.appendChild(span);
  card.appendChild(deleteBtn);

  return card;
}

// -------------------- LOAD TODOS --------------------
function loadTodos() {
  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  fetch(`${SERVER_URL}/api/v1/todo`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load todos");
      }
      return response.json();
    })
    .then((todos) => {
      const todoList = document.getElementById("todo-list");
      todoList.innerHTML = "";

      if (!todos || todos.length === 0) {
        todoList.innerHTML = `<p id="empty-message">No todos yet. Add one below!</p>`;
      } else {
        todos.forEach((todo) => {
          todoList.appendChild(createTodoCard(todo));
        });
      }
    })
    .catch((error) => {
      console.error("Error loading todos:", error);
      document.getElementById("todo-list").innerHTML =
        '<p style="color:red">Failed to load Todos!</p>';
    });
}

// -------------------- ADD TODO --------------------
function addTodo() {
  const input = document.getElementById("new-todo");
  const todoText = input.value.trim();

  if (!todoText) {
    alert("Please enter a todo!");
    return;
  }

  fetch(`${SERVER_URL}/api/v1/todo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title: todoText, isCompleted: false }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to add todo");
      }
      return response.json();
    })
    .then(() => {
      input.value = "";
      loadTodos();
    })
    .catch((error) => {
      alert(error.message);
    });
}

// -------------------- UPDATE TODO STATUS --------------------
function updateTodoStatus(todo) {
  fetch(`${SERVER_URL}/api/v1/todo`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(todo),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to update todo");
      }
      return response.json();
    })
    .then(() => loadTodos())
    .catch((error) => {
      alert(error.message);
    });
}

// -------------------- DELETE TODO --------------------
function deleteTodo(id) {
  fetch(`${SERVER_URL}/api/v1/todo/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }
      return response.text();
    })
    .then(() => loadTodos())
    .catch((error) => {
      alert(error.message);
    });
}

// -------------------- ON PAGE LOAD --------------------
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("todo-list")) {
    loadTodos();
  }
});
