let inpTodo = document.getElementById('inpTodo');
let todoBtn = document.getElementById('todoBtn');
let taskList = document.getElementById('taskList');
let result = document.querySelector('.result');

let counttodo = 1; 
result.textContent = `У вас есть ${counttodo} задач`;


document.querySelector(".task .deleteBtn").addEventListener("click", function() {
    this.parentElement.remove();
    counttodo--;
    result.textContent = `У вас есть ${counttodo} задач`;
});

document.querySelector(".task .doneBtn").addEventListener("click", function() {
    this.parentElement.classList.toggle("done");
});


todoBtn.addEventListener('click', () => {
    const text = inpTodo.value.trim();
    if (!text) return;

    let li = document.createElement('li');
    li.className = "task";

    let p = document.createElement('p');
    p.textContent = text;

    let doneBtn = document.createElement('button');
    doneBtn.textContent = "Done";

    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";

    li.append(p, doneBtn, deleteBtn);
    taskList.appendChild(li);

    counttodo++;
    result.textContent = `У вас есть ${counttodo} задач`;

    inpTodo.value = "";

    doneBtn.addEventListener('click', () => {
        li.classList.toggle('done');
    });

    deleteBtn.addEventListener('click', () => {
        li.remove();
        counttodo--;
        result.textContent = `У вас есть ${counttodo} задач`;
    });
});
