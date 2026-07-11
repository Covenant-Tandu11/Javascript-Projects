const addTaskForm = document.getElementById('add-task-form');
const addBtn = document.getElementById('add-btn');
const taskLists = document.getElementById('task-lists');
const inputText = document.getElementById('input-text');
const emptyState = document.getElementById('empty-state');
const completeTotalTasks = document.getElementById('complete-total-tasks');
const clearBtn = document.getElementById('clear-btn');


let tasks = [];

addTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const taskText = inputText.value.trim();

    if(!taskText) return;

    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false
    });
    inputText.value = '';
    renderTasks();
});

function renderTasks() {
    taskLists.innerHTML = '';
     if (tasks.length === 0) {
        emptyState.style.display = 'flex'; 
    }else{
        emptyState.style.display = 'none'
    }
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.setAttribute('data-index', index);
        li.innerHTML = `
            <div>
                <input type = "checkbox" class = "task-checkbox" ${task.completed ? 'checked' : ''}/>
                
                <span class="task-text" style = "${task.completed ? 'text-decoration: line-through; opacity:0.6;' : ''}">${task.text}</span>
            </div>
            <div class="task-actions">
                <button class="edit-btn"><i class="fas fa-edit"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `

        const taskCheckbox = li.querySelector('.task-checkbox');
        taskCheckbox.addEventListener('change', () => {
            task.completed = taskCheckbox.checked;

            renderTasks();
        });
        
        taskLists.appendChild(li);
    });
    
    completeTotalTasks.textContent = `${tasks.filter(t => t.completed).length}  of ${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} completed`;
}

clearBtn.addEventListener('click', () => {
    tasks = [];
    renderTasks()
    completeTotalTasks.textContent = '';
});

taskLists.addEventListener('click', (e) => {
    const taskItem = e.target.closest('.task-item');
    if(!taskItem) return;

    const index = parseInt(taskItem.getAttribute('data-index'));
    
    if(e.target.closest('.delete-btn')){
        
        tasks.splice(index, 1);
        renderTasks();
    }

    if(e.target.closest('.edit-btn')){
        const index = taskItem.getAttribute('data-index');
        const newTasks = prompt(`Edit Tasks: `, tasks[index].text);
        if(newTasks){
            tasks[index].text = newTasks;
            renderTasks();
        }
        
    }
})





