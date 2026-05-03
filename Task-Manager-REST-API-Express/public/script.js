const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const refreshBtn = document.getElementById("refreshBtn");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "#b91c1c" : "#166534";
}

async function fetchTasks() {
  const response = await fetch("/api/tasks");
  const result = await response.json();
  return result.data || [];
}

function renderTasks(tasks) {
  taskList.innerHTML = "";

  if (!tasks.length) {
    taskList.innerHTML = "<p>No tasks yet. Add your first task.</p>";
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement("article");
    item.className = "task-item";
    item.innerHTML = `
      <div class="task-top">
        <strong class="${task.status === "completed" ? "completed" : ""}">${task.title}</strong>
        <span class="badge">${task.status}</span>
      </div>
      <p>${task.description || "No description"}</p>
      <div class="task-actions">
        <button data-id="${task.id}" data-action="toggle">
          Mark as ${task.status === "pending" ? "Completed" : "Pending"}
        </button>
        <button data-id="${task.id}" data-action="delete">Delete</button>
      </div>
    `;

    taskList.appendChild(item);
  });
}

async function loadAndRenderTasks() {
  try {
    const tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (error) {
    showMessage("Unable to load tasks.", true);
  }
}

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    title: titleInput.value,
    description: descriptionInput.value
  };

  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok) {
      showMessage(result.message || "Failed to add task.", true);
      return;
    }

    showMessage("Task added.");
    taskForm.reset();
    await loadAndRenderTasks();
  } catch (error) {
    showMessage("Error while adding task.", true);
  }
});

refreshBtn.addEventListener("click", loadAndRenderTasks);

taskList.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const id = target.dataset.id;
  const action = target.dataset.action;
  if (!id || !action) {
    return;
  }

  try {
    if (action === "toggle") {
      const tasks = await fetchTasks();
      const selectedTask = tasks.find((task) => String(task.id) === id);
      if (!selectedTask) {
        showMessage("Task not found.", true);
        return;
      }

      const nextStatus = selectedTask.status === "pending" ? "completed" : "pending";
      const response = await fetch(`/api/tasks/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      const result = await response.json();
      if (!response.ok) {
        showMessage(result.message || "Could not update status.", true);
        return;
      }
      showMessage("Task status updated.");
    } else if (action === "delete") {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
      });
      const result = await response.json();
      if (!response.ok) {
        showMessage(result.message || "Could not delete task.", true);
        return;
      }
      showMessage("Task deleted.");
    }

    await loadAndRenderTasks();
  } catch (error) {
    showMessage("Request failed.", true);
  }
});

loadAndRenderTasks();
