function addTask() {
    let taskInput = document.getElementById("task");
    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        ${taskText}
        <button class="delete" onclick="this.parentElement.remove()">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}