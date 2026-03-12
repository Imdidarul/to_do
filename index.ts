type Task = {
    id: number,
    name: string,
    dueDate: string,
    completed: boolean
}


let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]")

// renderTasks()

function handleFormSubmit(e: Event){
    e.preventDefault()
    const form = document.querySelector("form") as HTMLFormElement
    const name = (document.getElementById("name")as HTMLInputElement).value
    const dueDate = (document.getElementById("duedate")as HTMLInputElement).value


    const task: Task = {
        id: Date.now(),
        name: name,
        dueDate: dueDate,
        completed: false
    }

    tasks.push(task)
    localStorage.setItem("tasks", JSON.stringify(tasks))

    renderTasks()

    form.reset()
}

function renderTasks(){
    const taskList = document.getElementById("tasklist")
    taskList.innerHTML = ""

    tasks.forEach(task=>{
        const li = document.createElement("li")
        li.className = "task"

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = task.completed

        checkbox.addEventListener("change",()=>{
            task.completed = checkbox.checked
            localStorage.setItem("tasks",JSON.stringify(tasks))
            renderTasks()
        })


        const text = document.createElement("span")
        text.textContent = `${task.name}  Due Date: ${task.dueDate}  `


        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"

        deleteBtn.addEventListener("click",()=>{
            tasks = tasks.filter(t=>t.id!==task.id)
            localStorage.setItem("tasks",JSON.stringify(tasks))
            renderTasks()
        })


        li.appendChild(checkbox)
        li.appendChild(text)
        li.appendChild(deleteBtn)

        taskList.appendChild(li)
    })
}

window.addEventListener("DOMContentLoaded",renderTasks)