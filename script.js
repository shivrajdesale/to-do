document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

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
