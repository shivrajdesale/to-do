document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');
  const themeToggle = document.getElementById('theme-toggle');

  // Initialize theme from localStorage or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  setTheme(initialTheme);

  // Theme toggle handler
  themeToggle.addEventListener('click', ()=>{
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  });

  function setTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      themeToggle.textContent = '☀️';
    } else {
      document.body.classList.remove('dark-theme');
      themeToggle.textContent = '🌙';
    }
  }

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const text = input.value.trim();
    if(!text) return;
    addTodo(text);
    input.value = '';
    input.focus();
  });

  function addTodo(text){
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.textContent = text;
    span.className = 'todo-text';
    span.addEventListener('click', ()=> { span.classList.toggle('completed'); });

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'delete';
    btn.textContent = 'Delete';
    btn.addEventListener('click', ()=> li.remove());

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  }
});
