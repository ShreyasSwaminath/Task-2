document.addEventListener('DOMContentLoaded', function () {
  // Contact form functionality
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });

    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });

  // To-Do List functionality
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  // Load tasks from localStorage
  loadTasks();

  addTaskBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      addTask();
    }
  });

  function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
      alert('Please enter a task!');
      return;
    }

    const taskItem = createTaskElement(taskText);
    taskList.appendChild(taskItem);

    taskInput.value = '';
    taskInput.focus();

    saveTasks();
  }

  function createTaskElement(text) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.innerHTML = '<i class="fas fa-check"></i>';
    completeBtn.title = 'Complete Task';

    completeBtn.addEventListener('click', function () {
      li.classList.toggle('completed');
      saveTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.title = 'Delete Task';

    deleteBtn.addEventListener('click', function () {
      li.remove();
      saveTasks();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    return li;
  }

  function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach((task) => {
      tasks.push({
        text: task.querySelector('.task-text').textContent,
        completed: task.classList.contains('completed'),
      });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach((task) => {
      const taskItem = createTaskElement(task.text);
      if (task.completed) {
        taskItem.classList.add('completed');
      }
      taskList.appendChild(taskItem);
    });
  }
});
