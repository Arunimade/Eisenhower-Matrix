document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const quadrants = document.querySelectorAll('.quadrant');
    let selectedQuadrant = null;
    let draggedTask = null;

    // Set up quadrant click to select where to add task
    quadrants.forEach(q => {
        q.addEventListener('click', function(e) {
            if (e.target === q || e.target.closest('h2')) {
                // Remove previous selection
                document.querySelectorAll('.quadrant').forEach(el => el.classList.remove('selected'));
                // Highlight selected quadrant
                this.classList.add('selected');
                selectedQuadrant = this.getAttribute('data-quadrant');
            }
        });

        // Drag & Drop support
        q.addEventListener('dragover', e => e.preventDefault());
        q.addEventListener('drop', function(e) {
            e.preventDefault();
            if (draggedTask) {
                const targetQuadrant = this.getAttribute('data-quadrant');
                const tasksContainer = this.querySelector('.tasks');
                tasksContainer.appendChild(draggedTask);
                draggedTask = null;
            }
        });
    });

    // Add new task
    function addTask() {
        const text = taskInput.value.trim();
        if (!text) return;

        if (!selectedQuadrant) {
            alert("Please select a quadrant first by clicking on it!");
            return;
        }

        const quadrantTasks = document.getElementById(`quadrant-${selectedQuadrant}`);
        const task = createTaskElement(text);
        quadrantTasks.appendChild(task);

        taskInput.value = '';
        document.querySelectorAll('.quadrant').forEach(el => el.classList.remove('selected'));
        selectedQuadrant = null;
    }

    // Create task element
    function createTaskElement(text) {
        const task = document.createElement('div');
        task.className = 'task';
        task.draggable = true;
        task.innerHTML = `
            <span>${text}</span>
            <button class="delete">&times;</button>
        `;

        // Drag events
        task.addEventListener('dragstart', () => {
            draggedTask = task;
            task.classList.add('dragging');
        });

        task.addEventListener('dragend', () => {
            task.classList.remove('dragging');
        });

        // Delete task
        task.querySelector('.delete').addEventListener('click', () => {
            task.remove();
        });

        return task;
    }

    // Event Listeners
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') addTask();
    });

    // Optional: Add visual feedback for selected quadrant
    const style = document.createElement('style');
    style.textContent = `
        .quadrant.selected {
            box-shadow: 0 0 0 6px white, 0 0 0 10px #FFD700 !important;
            transform: scale(1.02);
            z-index: 100;
        }
    `;
    document.head.appendChild(style);
});