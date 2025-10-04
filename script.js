// script.js - To-Do List with localStorage persistence
document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // In-memory tasks array (single source of truth)
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    // Save current tasks array to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Create a DOM <li> element for a task and append it to the list
    function createTaskElement(taskText) {
        const li = document.createElement('li');

        // Task text span
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(span);

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        // Remove behavior: remove element from DOM and from tasks array, then save
        removeBtn.addEventListener('click', () => {
            // Remove from DOM
            taskList.removeChild(li);

            // Remove first matching occurrence from tasks array and save
            const index = tasks.indexOf(taskText);
            if (index > -1) {
                tasks.splice(index, 1);
                saveTasks();
            }
        });

        li.appendChild(removeBtn);
        taskList.appendChild(li);
    }

    /**
     * addTask(taskText?, save = true)
     * - If taskTextParam provided, use it (useful when loading from storage).
     * - If not provided, read value from taskInput.
     * - If save === true, push task into tasks array and save to localStorage.
     */
    function addTask(taskTextParam, save = true) {
        const taskText = (typeof taskTextParam === 'string') ? taskTextParam.trim() : taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        // Create and display task element
        createTaskElement(taskText);

        // Persist to tasks array and localStorage if requested
        if (save) {
            tasks.push(taskText);
            saveTasks();

            // Clear input and focus for convenience
            taskInput.value = "";
            taskInput.focus();
        }
    }

    // Load tasks from localStorage and render them on the page
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks = storedTasks; // initialize in-memory array
        storedTasks.forEach(task => addTask(task, false)); // false = don't save again
    }

    // Attach event listeners
    addButton.addEventListener('click', () => addTask());
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') addTask();
    });

    // Initial load on page open
    loadTasks();
});
