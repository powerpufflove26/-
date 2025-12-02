document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');
    const tasksList = document.getElementById('tasksList');
    const taskCount = document.getElementById('taskCount');
    const titleInput = document.getElementById('taskTitle');
    const descriptionInput = document.getElementById('taskDescription');
    const titleCounter = titleInput.nextElementSibling;
    const descriptionCounter = descriptionInput.nextElementSibling;
    
    updateCharCounter(titleInput, titleCounter);
    updateCharCounter(descriptionInput, descriptionCounter);
    
    titleInput.addEventListener('input', () => updateCharCounter(titleInput, titleCounter));
    descriptionInput.addEventListener('input', () => updateCharCounter(descriptionInput, descriptionCounter));
    
   
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        
        if (title) {
            addTask(title, description);
            
    
            taskForm.reset();
            updateCharCounter(titleInput, titleCounter);
            updateCharCounter(descriptionInput, descriptionCounter);
            titleInput.focus();
           
            showSuccessAnimation();
        }
    });
    
 
    function addTask(title, description) {
        
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        
       
        const now = new Date();
        const dateString = formatDate(now);
        
        taskCard.innerHTML = `
            <div class="task-header">
                <div class="task-title">${escapeHtml(title)}</div>
                <div class="task-date">${dateString}</div>
            </div>
            ${description ? `<div class="task-description">${escapeHtml(description)}</div>` : ''}
            <div class="task-actions">
                <button class="btn-delete" onclick="deleteTask(this)">
                    <i class="fas fa-trash-alt"></i>
                    Удалить
                </button>
            </div>
        `;
        
      
        taskCard.style.opacity = '0';
        taskCard.style.transform = 'translateY(20px)';
        
        
        tasksList.prepend(taskCard);
        
      
        setTimeout(() => {
            taskCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            taskCard.style.opacity = '1';
            taskCard.style.transform = 'translateY(0)';
        }, 10);
        
    
        updateEmptyState();
        updateTaskCount();
    }
    
   
    window.deleteTask = function(button) {
        const taskCard = button.closest('.task-card');
        if (taskCard) {
         
            taskCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            taskCard.style.opacity = '0';
            taskCard.style.transform = 'translateY(-20px)';
            
           
            setTimeout(() => {
                taskCard.remove();
                updateEmptyState();
                updateTaskCount();
            }, 300);
        }
    };
    
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
  
    function updateEmptyState() {
        const existingTasks = tasksList.querySelectorAll('.task-card');
        
      
        const existingEmptyMessage = tasksList.querySelector('.empty-message');
        if (existingEmptyMessage) {
            existingEmptyMessage.remove();
        }
        
        
        if (existingTasks.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'empty-message';
            emptyMessage.innerHTML = `
                <i class="fas fa-seedling"></i>
                <h3>Список задач пуст</h3>
                <p>Добавьте свою первую задачу, чтобы начать организовывать свой день!</p>
                <p><small>Напишите название задачи и нажмите "Добавить"</small></p>
            `;
            tasksList.appendChild(emptyMessage);
        }
    }
    
 
    function updateTaskCount() {
        const existingTasks = tasksList.querySelectorAll('.task-card');
        taskCount.textContent = `(${existingTasks.length})`;
    }
    
  
    function updateCharCounter(input, counter) {
        const maxLength = input.getAttribute('maxlength');
        const currentLength = input.value.length;
        counter.textContent = `${currentLength}/${maxLength}`;
        
        
        if (currentLength > maxLength * 0.9) {
            counter.style.color = '#ef5350';
        } else if (currentLength > maxLength * 0.7) {
            counter.style.color = '#ff9800';
        } else {
            counter.style.color = '#81c784';
        }
    }
    
  
    function formatDate(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${day}.${month}.${year} ${hours}:${minutes}`;
    }
    
  
    function showSuccessAnimation() {
        const button = taskForm.querySelector('.btn-add');
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-check"></i> Задача добавлена!';
        button.style.background = 'linear-gradient(135deg, #66bb6a 0%, #43a047 100%)';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
        }, 1500);
    }
    
    updateEmptyState();
    updateTaskCount();
});