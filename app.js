const STORAGE_KEY = "skilltrack.tasks.v1";

export function calculateProgress(tasks) {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter(task => task.completed).length / tasks.length) * 100);
}

export function filterTasks(tasks, filter) {
  if (filter === "active") return tasks.filter(task => !task.completed);
  if (filter === "completed") return tasks.filter(task => task.completed);
  return [...tasks];
}

export function loadTasks(storage = globalThis.localStorage) {
  try {
    const saved = storage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter(task =>
      task && typeof task.id === "string" && typeof task.title === "string" &&
      typeof task.completed === "boolean" && typeof task.category === "string"
    ) : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks, storage = globalThis.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

if (typeof document !== "undefined") {
  const $ = selector => document.querySelector(selector);
  const list = $("#task-list");
  let tasks = loadTasks();
  let currentFilter = "all";
  let currentView = "dashboard";

  $("#today-date").textContent = new Intl.DateTimeFormat("en", { weekday:"short", month:"short", day:"numeric", year:"numeric" }).format(new Date());

  function updateStats() {
    const completed = tasks.filter(task => task.completed).length;
    const progress = calculateProgress(tasks);
    $("#total-count").textContent = tasks.length;
    $("#completed-count").textContent = completed;
    $("#active-count").textContent = tasks.length - completed;
    $("#progress-count").textContent = progress + "%";
    $("#ring-value").textContent = progress + "%";
    $("#progress-ring").style.background = `conic-gradient(var(--purple) ${progress * 3.6}deg, #eeeef5 0deg)`;
    $("#progress-note").textContent = tasks.length ? `${completed} of ${tasks.length} tasks completed. Keep going!` : "Add a task to start tracking your progress.";
  }

  function render() {
    list.replaceChildren();
    const visible = filterTasks(tasks, currentFilter).filter(task => currentView !== "goals" || task.category === "Learning");
    $("#empty-state").hidden = visible.length > 0;
    visible.forEach(task => {
      const item = document.createElement("li");
      item.className = "task-item" + (task.completed ? " done" : "");
      const check = document.createElement("input");
      check.type = "checkbox"; check.className = "task-check"; check.checked = task.completed;
      check.setAttribute("aria-label", "Mark " + task.title + " as completed");
      check.addEventListener("change", () => {
        tasks = tasks.map(entry => entry.id === task.id ? {...entry, completed:check.checked} : entry);
        persist();
      });
      const copy = document.createElement("div"); copy.className = "task-copy";
      const title = document.createElement("strong"); title.textContent = task.title;
      const meta = document.createElement("small"); meta.textContent = task.category + " · " + (task.completed ? "Completed" : "In progress");
      copy.append(title, meta);
      const remove = document.createElement("button"); remove.className = "delete-btn"; remove.type = "button";
      remove.textContent = "×"; remove.setAttribute("aria-label", "Delete " + task.title);
      remove.addEventListener("click", () => { tasks = tasks.filter(entry => entry.id !== task.id); persist(); });
      item.append(check, copy, remove); list.append(item);
    });
    updateStats();
  }

  function persist() { saveTasks(tasks); render(); }
  $("#task-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#task-input");
    const title = input.value.trim();
    if (!title) { input.focus(); return; }
    tasks.unshift({ id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random(), title, category: $("#task-category").value, completed:false });
    input.value = ""; persist(); input.focus();
  });
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    render();
  }));
  $("#quick-add").addEventListener("click", () => $("#task-input").focus());
  $("#show-all").addEventListener("click", () => {
    currentFilter = "all";
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
    render(); $("#task-input").focus();
  });
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach(item => item.classList.toggle("active", item === button));
    currentView = button.dataset.view;
    currentFilter = "all";
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
    if (currentView === "goals") {
      $("#list-heading").textContent = "Learning tasks";
      $("#task-category").value = "Learning";
    } else {
      $("#list-heading").textContent = currentView === "tasks" ? "My tasks" : "Your tasks";
    }
    render();
  }));
  render();
}
