document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  function renderTask(task) {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.className = task.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = task.text;
    span.style.flex = '1';
    li.appendChild(span);

    const btnDone = document.createElement('button');
    btnDone.textContent = task.completed ? 'Undo' : 'Done';
    btnDone.addEventListener('click', () => toggleComplete(task.id));
    li.appendChild(btnDone);

    const btnDel = document.createElement('button');
    btnDel.textContent = 'Del';
    btnDel.addEventListener('click', () => deleteTask(task.id));
    li.appendChild(btnDel);

    return li;
  }

  function loadTasks() {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [];
  }

  function saveTasks(tasks) {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }

  function renderAll() {
    const tasks = loadTasks();
    list.innerHTML = '';
    tasks.forEach(task => list.appendChild(renderTask(task)));
  }

  function addTask(text) {
    const tasks = loadTasks();
    const newTask = { id: Date.now().toString(), text, completed: false };
    tasks.push(newTask);
    saveTasks(tasks);
    renderAll();
  }

  function toggleComplete(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks(tasks);
      renderAll();
    }
  }

  function deleteTask(id) {
    let tasks = loadTasks();
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
    renderAll();
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
      addTask(text);
      input.value = '';
    }
  });

  renderAll();
});