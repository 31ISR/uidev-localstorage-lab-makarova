const STORAGE_KEY = 'todos'

const form = document.getElementById('todo-form')
const input = document.getElementById('todo-input')
const list = document.getElementById('todo-list')
const emptyState = document.getElementById('empty-state')
const counter = document.getElementById('counter')
const clearBtn = document.getElementById('clear-btn')

let todos = [] // текущее состояние в памяти

//Запись в localStorage сделать над

function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo" + (todo.done ? " todo--done" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo__checkbox";
    checkbox.checked = todo.done;

    const text = document.createElement("span");
    text.className = "todo__text";
    text.textContent = todo.text; 

    const del = document.createElement("button");
    del.type = "button";
    del.className = "todo__delete";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Удалить задачу");

    li.append(checkbox, text, del);
    list.append(li);
  });

  emptyState.hidden = todos.length > 0;

  const doneCount = todos.filter((t) => t.done).length;
  counter.textContent = `Всего: ${todos.length} | Выполнено: ${doneCount}`;
}

//toggleTodo(id) тож нада

loadTodos()
render()