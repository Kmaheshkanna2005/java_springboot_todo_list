const SERVER_URL = "http://localhost:8080";

// -------------------- LOGIN PAGE LOGIC --------------------
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${SERVER_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");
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
    .then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Registration failed");
      alert("Registered successfully! Please login.");
      window.location.href = "login.html";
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

  const span = document.createElement("span");
  span.textContent = todo.title;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  deleteBtn.onclick = () => {
    card.classList.add("removing");
    setTimeout(() => {
      deleteTodo(todo.id);
      card.remove();
    }, 250);
  };

  card.append(span, deleteBtn);
  return card;
}

// -------------------- LOAD TODOS --------------------
function loadTodos() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  fetch(`${SERVER_URL}/api/v1/todo`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then((res) => {
      if (res.status === 403) throw new Error("Session expired");
      return res.json();
    })
    .then((todos) => {
      const list = document.getElementById("todo-list");
      list.innerHTML = "";

      if (!todos.length) {
        list.innerHTML = `<p id="empty-message">No todos yet. Add one below!</p>`;
        return;
      }

      todos.forEach((t) => list.appendChild(createTodoCard(t)));
    })
    .catch((err) => {
      console.error("Error loading todos:", err);
      document.getElementById("todo-list").innerHTML =
        '<p style="color:red">Failed to load Todos!</p>';
    });
}

// -------------------- ADD TODO --------------------
function addTodo() {
  const token = localStorage.getItem("token");
  const input = document.getElementById("new-todo");
  const todoText = input.value.trim();
  if (!todoText) return alert("Please enter a todo!");

  fetch(`${SERVER_URL}/api/v1/todo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title: todoText, isCompleted: false }),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Failed to add todo");
      return res.json();
    })
    .then(() => {
      input.value = "";
      loadTodos();
    })
    .catch((err) => alert(err.message));
}

// -------------------- DELETE TODO --------------------
function deleteTodo(id) {
  const token = localStorage.getItem("token");
  fetch(`${SERVER_URL}/api/v1/todo/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
    .then((res) => {
      if (!res.ok) throw new Error("Failed to delete todo");
      return res.text();
    })
    .then(() => loadTodos())
    .catch((err) => alert(err.message));
}

// -------------------- INITIALIZATION --------------------
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("todo-list")) loadTodos();
});
