
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    let task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");
        span.textContent = task.name;

        let actions = document.createElement("div");
        actions.className = "task-actions";

        let completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Done";
        completeButton.className = "complete-btn";

        completeButton.onclick = function () {
            completeTask(task.id);
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function () {
            deleteTask(task.id);
        };

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

    document.getElementById("taskCount").textContent =
        "Total Tasks: " + tasks.length;
}

function completeTask(id) {

    let task = tasks.find(function (item) {
        return item.id === id;
    });

    if (task) {
        task.completed = !task.completed;
    }

    displayTasks();
}

function deleteTask(id) {

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    displayTasks();
}
