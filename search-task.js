document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const result = document.getElementById("result");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const id = document.getElementById("taskId").value.trim().toUpperCase();
    const task = TaskManager.readTasks().find(item => item.id.toUpperCase() === id);
    if (!task) {
      result.innerHTML = '<p class="message error">No task found with that ID.</p>';
      return;
    }
    result.innerHTML = `<article class="task-card">
      <div class="task-top"><div><h2>${TaskManager.escapeHtml(task.title)}</h2><p class="task-meta">${TaskManager.escapeHtml(task.id)} · ${TaskManager.escapeHtml(task.type)}</p></div>
      <span class="tag ${task.completed ? "completed" : ""}">${task.completed ? "Completed" : "Pending"}</span></div>
      <p>${TaskManager.escapeHtml(task.description || "No description provided.")}</p>
      <p class="muted">Deadline: ${TaskManager.formatDate(task.deadline)}</p>
    </article>`;
  });
});
