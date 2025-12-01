const CreateTask = document.getElementById("Create-task");
const modal = document.querySelector('.modal');
const x = document.querySelector(".belete-box");
const AddTask = document.getElementById("add-Task");
const taskInput = document.getElementById("taskInput");
const dayInput = document.getElementById("dayInput");
const todo = document.querySelector(".todo");
const EditTask = document.querySelector(".Edit-task");

let tasklists = [];


// ====== Save to localStorage =======
function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasklists));
}

// ====== Load from localStorage =======
function showTask() {
    tasklists = JSON.parse(localStorage.getItem("tasks")) || [];
    render();
}

// ====== Render UI =======
function render() {
    todo.innerHTML = "";

    tasklists.forEach((t, index) => {

        const todolists = document.createElement("div");
        todolists.classList.add("todo-list");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = t.completed;
        checkbox.addEventListener("change", () => {
            t.completed = checkbox.checked;
            saveTask();
            render();
        });
        todolists.appendChild(checkbox);

        // Task Text
        const ul = document.createElement("ul");
        const liTask = document.createElement("li");
        liTask.textContent = t.task;
        const liDay = document.createElement("li");
        liDay.textContent = t.day;

        if (t.completed) {
            liTask.style.textDecoration = "line-through";
            liDay.style.textDecoration = "line-through";
            todolists.style.background = "#99e1ad";
        }

        ul.appendChild(liTask);
        ul.appendChild(liDay);
        todolists.appendChild(ul);

        // Edit / Delete buttons
        const btnBox = document.createElement("div");

        const Edit = document.createElement("button");
        Edit.textContent = "Edit";
        Edit.classList.add("Edit");

        const Delete = document.createElement("button");
        Delete.textContent = "Delete";
        Delete.classList.add("Delete");

        btnBox.appendChild(Edit);
        btnBox.appendChild(Delete);
        todolists.appendChild(btnBox);

        // ====== Delete Task =====
        Delete.addEventListener("click", () => {
            tasklists.splice(index, 1);
            saveTask();
            render();
        });

        // ====== Edit Task =====
        Edit.addEventListener("click", () => {
            if (checkbox.checked === true) {
                alert("You can't edit completed task");
            } else {


                const EditTaskInput = EditTask.querySelector(".Edit-input-task");
                const EditDayInput = EditTask.querySelector(".Edit-input-day");
                const EditDeleteBox = EditTask.querySelector(".Edit-belete-box");

                EditTask.style.display = "flex";

                EditDeleteBox.addEventListener("click", () => {
                    EditTask.style.display = "none";
                });

                EditTaskInput.value = t.task;
                EditDayInput.value = t.day;
                const EditAddTask = EditTask.querySelector(".Edit-input-add");


                EditAddTask.onclick = () => {
                    const newTask = EditTaskInput.value.trim();
                    const newDay = EditDayInput.value.trim();
                    if (newTask === "" || newDay === "") {
                        alert("Please enter a task and a day.");
                        return;
                    }
                    t.task = newTask;
                    t.day = newDay;
                    saveTask();
                    render();
                    EditTask.style.display = "none";
                };
            }
        });




        todo.appendChild(todolists);
    });
}




// ===== Show Modal =====
CreateTask.addEventListener("click", () => {
    modal.style.display = "flex";
});

// ===== Close Modal =====
x.addEventListener("click", () => {
    modal.style.display = "none";
});

// ===== Add Task =====
AddTask.addEventListener("click", () => {

    if (taskInput.value.trim() === "" || dayInput.value.trim() === "") {
        alert("Please enter a task and a day.");
        return;
    }

    tasklists.push({
        task: taskInput.value.trim(),
        day: dayInput.value.trim(),
        completed: false
    });
    console.log(tasklists);

    saveTask();
    render();

    modal.style.display = "none";
    taskInput.value = "";
    dayInput.value = "";
});

// Load tasks when page opened
showTask();
