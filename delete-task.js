document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("completedList");
  const message = document.getElementById("message");

  function render() {
    const completed = TaskManager.readTasks().filter(task => task.completed);
    if (!completed.length) {
      list.innerHTML = '<p class="empty">There are no completed tasks to delete.</p>';
      return;
    }
    list.innerHTML = completed.map(task => `
      <article class="task-card">
        <label class="inline-check"><input type="checkbox" value="${TaskManager.escapeHtml(task.id)}">
          <span><strong>${TaskManager.escapeHtml(task.title)}</strong><br><span class="task-meta">${TaskManager.escapeHtml(task.id)} · ${TaskManager.escapeHtml(task.type)}</span></span>
        </label>
      </article>`).join("");
  }

  document.getElementById("deleteSelected").addEventListener("click", () => {
    const selected = [...list.querySelectorAll('input[type="checkbox"]:checked')].map(input => input.value);
    if (!selected.length) {
      message.className = "message error";
      message.textContent = "Select at least one completed task.";
      return;
    }
    if (!window.confirm(`Delete ${selected.length} selected completed task(s)?`)) return;
    const remaining = TaskManager.readTasks().filter(task => !selected.includes(task.id) || !task.completed);
    TaskManager.saveTasks(remaining);
    message.className = "message success";
    message.textContent = "Selected completed tasks deleted.";
    render();
  });
  render();
});