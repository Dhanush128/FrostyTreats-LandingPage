const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return alert('Please enter a task!');

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="doneBtn">✔</button>
      <button class="deleteBtn">✖</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = '';

  // Mark as done
  li.querySelector('.doneBtn').addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete task
  li.querySelector('.deleteBtn').addEventListener('click', () => {
    li.remove();
  });
}
