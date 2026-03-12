var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
// renderTasks()
function handleFormSubmit(e) {
    e.preventDefault();
    var form = document.querySelector("form");
    var name = document.getElementById("name").value;
    var dueDate = document.getElementById("duedate").value;
    var task = {
        id: Date.now(),
        name: name,
        dueDate: dueDate,
        completed: false
    };
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    form.reset();
}
function renderTasks() {
    var taskList = document.getElementById("tasklist");
    taskList.innerHTML = "";
    tasks.forEach(function (task) {
        var li = document.createElement("li");
        li.className = "task";
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });
        var text = document.createElement("span");
        text.textContent = "".concat(task.name, "  Due Date: ").concat(task.dueDate, "  ");
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function () {
            tasks = tasks.filter(function (t) { return t.id !== task.id; });
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });
        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
window.addEventListener("DOMContentLoaded", renderTasks);
