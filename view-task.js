document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("taskList");
  const filterButtons = document.querySelectorAll("[data-filter]");
  let currentFilter = "All";

  function render() {
    const tasks = TaskManager.readTasks();
    const filtered = tasks.filter(task => {
      if (currentFilter === "All") return true;
      if (currentFilter === "Completed") return task.completed;
      return task.type === currentFilter;
    });
    if (!filtered.length) {
      list.innerHTML = '<p class="empty">No tasks found in this category.</p>';
      return;
    }
    list.innerHTML = filtered.map(task => `
      <article class="task-card">
        <div class="task-top">
          <div><h3>${TaskManager.escapeHtml(task.title)}</h3><div class="task-meta">${TaskManager.escapeHtml(task.id)} · ${TaskManager.escapeHtml(task.type)} · ${TaskManager.formatDate(task.deadline)}</div></div>
          <span class="tag ${task.completed ? "completed" : task.type === "Urgent" ? "urgent" : ""}">${task.completed ? "Completed" : "Pending"}</span>
        </div>
        <p>${TaskManager.escapeHtml(task.description || "No description provided.")}</p>
        ${task.completed ? "" : `<label class="inline-check"><input type="checkbox" data-complete="${TaskManager.escapeHtml(task.id)}"> Mark as completed</label>`}
      </article>`).join("");
  }

  filterButtons.forEach(button => button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    render();
  }));

  list.addEventListener("change", event => {
    const id = event.target.dataset.complete;
    if (!id) return;
    const tasks = TaskManager.readTasks();
    const task = tasks.find(item => item.id === id);
    if (task) task.completed = true;
    TaskManager.saveTasks(tasks);
    render();
  });
  render();
});