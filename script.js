const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];

addBtn.addEventListener("click", function () {

    const text = todoInput.value.trim();

    if (text === "") {
        alert("Please enter a todo");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text
    };

    todos.push(todo);

    todoInput.value = "";

    displayTodos();
});


function displayTodos() {

    todoList.innerHTML = "";

    todos.forEach(function (todo) {

        const li = document.createElement("li");
        li.setAttribute("class","todo");
        // li.classList.add("todo");

        const span = document.createElement("span");
        span.classList.add("todo-text");

        span.textContent = todo.text;

        const actions = document.createElement("div");
        actions.classList.add("actions");


        // EDIT BUTTON
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.classList.add("edit");

        editBtn.addEventListener("click", function () {

            const newText = prompt("Edit your todo:", todo.text);

            if (newText !== null && newText.trim() !== "") {

                todo.text = newText.trim();

                displayTodos();
            }
        });


        // DELETE BUTTON
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete");

        deleteBtn.addEventListener("click", function () {

            todos = todos.filter(function (item) {
                return item.id !== todo.id;
            });

            displayTodos();
        });


        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        todoList.appendChild(li);
    });
}