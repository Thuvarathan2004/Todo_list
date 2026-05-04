// DOM Elements
const form = document.getElementById('form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filters button');
const categoryInput = document.getElementById('category');
const progressBar = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const themeToggle = document.getElementById('theme-toggle');

// State
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// ======================
// ADD TASK
// ======================
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    completed: false,
    category: categoryInput.value
  };

  if (task.text === '') return;

  tasks.push(task);

  input.value = '';

  saveTasks();
  renderTasks();
});

// ======================
// RENDER TASKS
// ======================
function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.toggle('completed', task.completed);

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">
        ${task.text}
        <span class="badge ${task.category}">${task.category}</span>
      </span>
      <div>
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">X</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

// ======================
// TOGGLE TASK
// ======================
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  renderTasks();
}

// ======================
// DELETE TASK
// ======================
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

// ======================
// SAVE TO LOCALSTORAGE
// ======================
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ======================
// FILTER TASKS
// ======================
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter');

    // Active button UI
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    renderTasks();
  });
});

// ======================
// PROGRESS BAR
// ======================
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressBar.style.width = percent + '%';
  progressText.innerText = percent + '%';
}

// ======================
// DARK MODE
// ======================
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// ======================
// INIT
// ======================
renderTasks();