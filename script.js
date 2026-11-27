let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function show() {
  const list = document.getElementById('list');
  list.innerHTML = '';
  tasks.forEach((task, i) => {
    const item = document.createElement('li');
    item.textContent = task;
    item.onclick = () => { tasks.splice(i, 1); save(); };
    list.appendChild(item);
  });
}

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  show();
}

function addTask() {
  const box = document.getElementById('taskBox');
  if (box.value.trim() === '') return;
  tasks.push(box.value);
  box.value = '';
  save();
}

show();