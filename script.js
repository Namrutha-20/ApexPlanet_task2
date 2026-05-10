document.addEventListener('DOMContentLoaded', () => {
   
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and close
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            if (newTheme === 'dark') {
                htmlElement.setAttribute('data-theme', 'dark');
            } else {
                htmlElement.removeAttribute('data-theme');
            }
            
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
    const todoForm = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const clearAllBtn = document.getElementById('clear-all-btn');
    const emptyState = document.getElementById('empty-state');
    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');
    const taskError = document.getElementById('task-error');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    renderTasks();

    if (todoForm) {
        todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const taskText = taskInput.value.trim();
            
            if (taskText === '') {
                showError(taskInput, taskError, 'Task cannot be empty.');
                return;
            }
            
            clearError(taskInput, taskError);
            
            const newTask = {
                id: Date.now().toString(),
                text: taskText,
                completed: false
            };
            
            tasks.push(newTask);
            saveTasks();
            renderTasks();
            taskInput.value = '';
        });
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if (tasks.length > 0) {
                if (confirm('Are you sure you want to clear all tasks?')) {
                    tasks = [];
                    saveTasks();
                    renderTasks();
                }
            }
        });
    }
    if (taskList) {
        taskList.addEventListener('click', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (!taskItem) return;
            
            const taskId = taskItem.dataset.id;
    
            if (e.target.closest('.delete-btn')) {
                tasks = tasks.filter(task => task.id !== taskId);
                saveTasks();
                renderTasks();
            }
            if (e.target.classList.contains('task-checkbox')) {
                const task = tasks.find(t => t.id === taskId);
                if (task) {
                    task.completed = e.target.checked;
                    saveTasks();
                    updateStats();
                    
                    if (task.completed) {
                        taskItem.classList.add('completed');
                    } else {
                        taskItem.classList.remove('completed');
                    }
                }
            }
        });
    }

    function renderTasks() {
        if (!taskList || !emptyState) return;
        
        taskList.innerHTML = '';
        
        if (tasks.length === 0) {
            emptyState.classList.add('active');
        } else {
            emptyState.classList.remove('active');
            
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.completed ? 'completed' : ''}`;
                li.dataset.id = task.id;
                
                li.innerHTML = `
                    <div class="task-content">
                        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark task as complete">
                        <span class="task-text">${escapeHTML(task.text)}</span>
                    </div>
                    <button class="delete-btn" aria-label="Delete task"><i class="fa-solid fa-xmark"></i></button>
                `;
                
                taskList.appendChild(li);
            });
        }
        
        updateStats();
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function updateStats() {
        if (totalTasksEl && completedTasksEl) {
            totalTasksEl.textContent = tasks.length;
            const completedCount = tasks.filter(t => t.completed).length;
            completedTasksEl.textContent = completedCount;
        }
    }

    // Helper to prevent XSS
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
    const contactForm = document.getElementById('contact-form');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate Name
            if (fullNameInput.value.trim() === '') {
                showError(fullNameInput, document.getElementById('name-error'), 'Full name is required.');
                isValid = false;
            } else {
                clearError(fullNameInput, document.getElementById('name-error'));
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                showError(emailInput, document.getElementById('email-error'), 'Email is required.');
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, document.getElementById('email-error'), 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearError(emailInput, document.getElementById('email-error'));
            }
          
            const phoneVal = phoneInput.value.trim().replace(/[\s-()]/g, ''); 
            if (phoneVal !== '') {
                if (!/^\d+$/.test(phoneVal) || phoneVal.length < 10 || phoneVal.length > 15) {
                    showError(phoneInput, document.getElementById('phone-error'), 'Please enter a valid phone number (10-15 digits).');
                    isValid = false;
                } else {
                    clearError(phoneInput, document.getElementById('phone-error'));
                }
            } else {
                
                showError(phoneInput, document.getElementById('phone-error'), 'Phone number is required.');
                isValid = false;
            }
            
            if (messageInput.value.trim() === '') {
                showError(messageInput, document.getElementById('message-error'), 'Message cannot be empty.');
                isValid = false;
            } else {
                clearError(messageInput, document.getElementById('message-error'));
            }
            
            if (isValid) {
               
                alert('Success! Your message has been sent successfully. We will get back to you soon.');
                contactForm.reset();
            
                [fullNameInput, emailInput, phoneInput, messageInput].forEach(input => {
                    const group = input.closest('.form-group');
                    if(group) group.classList.remove('error');
                });
            }
        });
    }
    function showError(input, errorElement, message) {
        if (!input || !errorElement) return;
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
        }
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        if (!input || !errorElement) return;
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('error');
        }
        errorElement.textContent = '';
    }
});
