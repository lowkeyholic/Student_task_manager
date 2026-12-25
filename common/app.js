/* Shared browser storage and task utilities. */
(function () {
  "use strict";

  const STORAGE_KEY = "studentTaskManager.tasks";
  const COUNTER_KEY = "studentTaskManager.counters";

  function readTasks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (error) {
      console.error("Could not read saved tasks:", error);
      return [];
    }
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function readCounters() {
    try {
      return JSON.parse(localStorage.getItem(COUNTER_KEY) || '{"U":0,"D":0,"G":0}');
    } catch (error) {
      return { U: 0, D: 0, G: 0 };
    }
  }

  function nextTaskId(type) {
    const prefix = ({ Urgent: "U", Deadline: "D", Goal: "G" })[type];
    if (!prefix) throw new Error("Choose a valid task type.");
    const counters = readCounters();
    counters[prefix] = Number(counters[prefix] || 0) + 1;
    localStorage.setItem(COUNTER_KEY, JSON.stringify(counters));
    return `T-${prefix}${String(counters[prefix]).padStart(2, "0")}`;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function formatDate(value) {
    if (!value) return "No date";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
  }

  window.TaskManager = { readTasks, saveTasks, nextTaskId, escapeHtml, formatDate };
})();
