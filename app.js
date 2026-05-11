// ── Grab elements from HTML ──
const taskInput      = document.querySelector('.task input');
const prioritySelect = document.querySelector('.conditions .priorities select');
const addButton      = document.getElementById('inp');
const taskContent    = document.querySelector('.task-content');
const emptyState     = document.querySelector('.empty-tasks');
const taskSection    = document.querySelector('.tasks-section');
const searchInput    = document.querySelector('.search input');
const filterButtons  = document.querySelectorAll('.task-buttons button');
const toggleButton   = document.querySelector('.toggle button');
const taskCounter    = document.querySelector('.task-counter');
const totalCard      = document.querySelectorAll('.analytics-card p')[0];
const pendingCard    = document.querySelectorAll('.analytics-card p')[1];
const completedCard  = document.querySelectorAll('.analytics-card p')[2];
const progressText   = document.querySelector('.progress-text');
const footerButtons  = document.querySelectorAll('.footer-buttons button');

// ── App Data ──
let tasks = [];
let isDarkMode = false;
let activeFilter = 'All';

//   ADD A TASK

addButton.addEventListener('click', () => {
    addTask();
});

taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

const addTask = () => {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    const newTask = {
        text: text,
        priority: prioritySelect.value,
        completed: false
    };
    tasks.push(newTask);
    taskInput.value = '';
    displayTasks();
};

//   DISPLAY TASKS

const displayTasks = () => {
    taskContent.innerHTML = '';

    // Step 1: Filter by active button (All / Pending / Completed)
    let filteredTasks = [];

    for (let i = 0; i < tasks.length; i++) {
        if (activeFilter === 'All') {
            filteredTasks.push(tasks[i]);
        } else if (activeFilter === 'Pending' && tasks[i].completed === false) {
            filteredTasks.push(tasks[i]);
        } else if (activeFilter === 'Completed' && tasks[i].completed === true) {
            filteredTasks.push(tasks[i]);
        }
    }

    // Step 2: Filter by search text
    let finalTasks = [];
    const searchText = searchInput.value.toLowerCase();

    for (let i = 0; i < filteredTasks.length; i++) {
        if (filteredTasks[i].text.toLowerCase().includes(searchText)) {
            finalTasks.push(filteredTasks[i]);
        }
    }

    // Step 3: Show empty state if no tasks
    if (finalTasks.length === 0) {
        taskSection.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        taskSection.style.display = 'block';
        emptyState.style.display = 'none';
    }

    // Step 4: Build a card for each task
    for (let i = 0; i < finalTasks.length; i++) {
        const task = finalTasks[i];
        const realIndex = tasks.indexOf(task);

        const taskDiv = document.createElement('div');
        taskDiv.style.padding = '12px';
        taskDiv.style.marginBottom = '10px';
        taskDiv.style.background = '#f8fafc';
        taskDiv.style.borderRadius = '10px';
        taskDiv.style.border = '1px solid #e2e8f0';

        const strikeStyle = task.completed ? 'text-decoration: line-through; opacity: 0.5;' : '';

        taskDiv.innerHTML =
            `<input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span style="${strikeStyle}">${task.text}</span>
            <strong>(${task.priority})</strong>
            <br><br>
            <button onclick="editTask(${realIndex})" style="height:40px; width:40px; border:none; border-radius:50%; background:#c7d2fe; color:#4338ca; cursor:pointer; margin-right:5px;">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button onclick="deleteTask(${realIndex})" style="height:40px; width:40px; border:none; border-radius:50%; background:#fecaca; color:#dc2626; cursor:pointer;">
                <i class="fa-solid fa-trash"></i>
            </button>`;

        // Checkbox toggle
        const checkbox = taskDiv.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            tasks[realIndex].completed = checkbox.checked;
            displayTasks();
        });

        taskContent.appendChild(taskDiv);
    }

    updateAnalytics();
};

//   DELETE A TASK

const deleteTask = (index) => {
    tasks.splice(index, 1);
    displayTasks();
};

//   EDIT A TASK

const editTask = (index) => {
    const newText = prompt('Edit your task:', tasks[index].text);
    if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        displayTasks();
    }
};

//   FILTER BUTTONS

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function() {

        // Reset all buttons
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].style.background = '#e0e7ff';
            filterButtons[j].style.color = '#4338ca';
        }

        // Highlight clicked button
        this.style.background = '#4f46e5';
        this.style.color = 'white';
        activeFilter = this.textContent.trim();
        displayTasks();
    });
}

//   SEARCH

searchInput.addEventListener('input', () => {
    displayTasks();
});

//   ANALYTICS + PROGRESS

const updateAnalytics = () => {
    const total = tasks.length;
    let completed = 0;
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed === true) {
            completed++;
        }
    }
    const pending = total - completed;
    let percentage = 0;
    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }
    totalCard.textContent     = total;
    pendingCard.textContent   = pending;
    completedCard.textContent = completed;
    progressText.textContent  = `Productivity Progress: ${percentage}%`;
    taskCounter.textContent   = `${pending} Tasks Remaining. Complete at the earliest!`;
};

//   FOOTER BUTTONS

// Mark all completed
footerButtons[0].addEventListener('click', () => {
    for (let i = 0; i < tasks.length; i++) {
        tasks[i].completed = true;
    }
    displayTasks();
});

// Mark all incomplete
footerButtons[1].addEventListener('click', () => {
    for (let i = 0; i < tasks.length; i++) {
        tasks[i].completed = false;
    }
    displayTasks();
});

// Clear all tasks
footerButtons[2].addEventListener('click', () => {
    tasks = [];
    displayTasks();
});

//   DARK MODE

toggleButton.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.body.style.background = '#0f172a';
        document.body.style.color = '#e2e8f0';
        toggleButton.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.style.background = 'linear-gradient(135deg, #dbeafe, #f5f3ff, #fae8ff)';
        document.body.style.color = '#1e293b';
        toggleButton.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

//   START THE APP

displayTasks();