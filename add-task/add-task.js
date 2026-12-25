document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("addTaskForm");
  const type = document.getElementById("type");
  const deadline = document.getElementById("deadline");
  const message = document.getElementById("message");

  type.addEventListener("change", () => {
    deadline.required = type.value === "Deadline";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    if (!title || !type.value) {
      message.className = "message error";
      message.textContent = "Please enter a title and choose a task type.";
      return;
    }
    if (type.value === "Deadline" && !deadline.value) {
      message.className = "message error";
      message.textContent = "Please select a deadline date for a Deadline task.";
      return;
    }
    const tasks = TaskManager.readTasks();
    const id = TaskManager.nextTaskId(type.value);
    tasks.push({ id, title, description, type: type.value, deadline: deadline.value, completed: false, createdAt: new Date().toISOString() });
    TaskManager.saveTasks(tasks);
    message.className = "message success";
    message.textContent = `Task saved successfully. Your task ID is ${id}.`;
    form.reset();
    deadline.required = false;
  });
});
