  function addTask() {
        const input = document.getElementById ("taskInput");
        const taskText = input.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.innerText = taskText;

        const actions = document.createElement("div");
        actions.classList.add("actions");

        const completeBtn = document.createElement("button");
        completeBtn.innerText = "✔";
        completeBtn.classList.add("complete-btn");
        completeBtn.onclick = function() {
            li.classList.toggle("completed");
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "✖";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.onclick = function() {
            li.remove();
        };

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        document.getElementById("taskList").appendChild(li);

        input.value = "";
    }