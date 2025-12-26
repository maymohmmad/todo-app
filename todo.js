   
const todoInput = document.getElementById('todo-input');
            const todoList = document.getElementById('todo-list');
            const itemsLeft = document.getElementById('items-left');
            const filterBtns = document.querySelectorAll('.filter-btn');
            const clearCompletedBtn = document.getElementById('clear-completed');
            const themeToggle = document.querySelector('.theme-toggle');
           const footertodo =document.querySelector('.todo-footer')  ;
let back = document.getElementById('back');
let imaback = document.getElementById('imaback');
let imgback = document.getElementById('imgback');
const btn = document.getElementById('togglebutton');
const body = document.body;
const icon =document.getElementById('toggleicon')


     let todos = JSON.parse(localStorage.getItem('todos')) || [];
            let currentFilter = 'all';
            let draggedItem = null;


   btn.addEventListener('click', ()=>{
body.classList.toggle('light-mood');
if(body.classList.contains('light-mood')){
icon.src = 'images/icon-sun.svg';
imaback.src = 'images/bg-desktop-dark.jpg';
back.style.backgroundColor =" #161722";
back.style.color =" #fff";
todoInput.style.backgroundColor ="var(--container-bg)";
todoList.style.backgroundColor ="  hsl(235, 24%, 19%)";
footertodo.style.backgroundColor ="  hsl(235, 24%, 19%)";

}else{
  icon.src = 'images/icon-moon.svg';
imaback.src = 'images/bg-desktop-light.jpg';
back.style.backgroundColor =" #fff";
back.style.color =" #161722";
todoInput.style.backgroundColor =" #fff";
todoList.style.backgroundColor =" #fff";
footertodo.style.backgroundColor ="  #fff";
filterBtns.style.color =" #161722";

}
   });

  

            // تهيئة التطبيق
            function init() {
                renderTodos();
                updateItemsLeft();
                
                // إضافة المهام الافتراضية إذا لم تكن هناك مهام
                if (todos.length === 0) {
                    addDefaultTodos();
                }
            }
            
            // إضافة مهام افتراضية
            function addDefaultTodos() {
                const defaultTodos = [
                    { id: Date.now(), text: 'إكمال دورة الجافاسكريبت عبر الإنترنت', completed: false },
                    { id: Date.now() + 1, text: 'الركض حول الحديقة 3 مرات', completed: false },
                    { id: Date.now() + 2, text: 'تأمل لمدة 10 دقائق', completed: false },
                    { id: Date.now() + 3, text: 'القراءة لمدة ساعة', completed: false },
                    { id: Date.now() + 4, text: 'شراء البقالة', completed: false },
                    { id: Date.now() + 5, text: 'إكمال تطبيق قائمة المهام على Frontend Mentor', completed: false }
                ];
                
                todos = defaultTodos;
                saveTodos();
                renderTodos();
                updateItemsLeft();
            }
            
            // حفظ المهام في localStorage
            function saveTodos() {
                localStorage.setItem('todos', JSON.stringify(todos));
            }
            
            // عرض المهام
            function renderTodos() {
                todoList.innerHTML = '';
                
                let filteredTodos = todos;
                
                if (currentFilter === 'active') {
                    filteredTodos = todos.filter(todo => !todo.completed);
                } else if (currentFilter === 'completed') {
                    filteredTodos = todos.filter(todo => todo.completed);
                }
                
                filteredTodos.forEach(todo => {
                    const todoItem = document.createElement('div');
                    todoItem.className = 'todo-item';
                    todoItem.draggable = true;
                    todoItem.dataset.id = todo.id;
                    
                    todoItem.innerHTML = `
                        <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                        <span class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
                        <button class="delete-btn">×</button>
                    `;
                    
                    todoList.appendChild(todoItem);
                });
                
                // إضافة مستمعي الأحداث
                addEventListeners();
            }
            
            // إضافة مستمعي الأحداث
            function addEventListeners() {
                // مربعات الاختيار
                document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
                    checkbox.addEventListener('change', function() {
                        const id = parseInt(this.closest('.todo-item').dataset.id);
                        toggleTodo(id);
                    });
                });
                
                // أزرار الحذف
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = parseInt(this.closest('.todo-item').dataset.id);
                        deleteTodo(id);
                    });
                });
                
                // إمكانية السحب والإفلات
                document.querySelectorAll('.todo-item').forEach(item => {
                    item.addEventListener('dragstart', handleDragStart);
                    item.addEventListener('dragover', handleDragOver);
                    item.addEventListener('drop', handleDrop);
                    item.addEventListener('dragend', handleDragEnd);
                });
            }
            
            // إضافة مهمة جديدة
            function addTodo(text) {
                if (text.trim() === '') return;
                
                const newTodo = {
                    id: Date.now(),
                    text: text.trim(),
                    completed: false
                };
                
                todos.push(newTodo);
                saveTodos();
                renderTodos();
                updateItemsLeft();
                todoInput.value = '';
            }
            
            // تبديل حالة المهمة
            function toggleTodo(id) {
                todos = todos.map(todo => {
                    if (todo.id === id) {
                        return { ...todo, completed: !todo.completed };
                    }
                    return todo;
                });
                
                saveTodos();
                renderTodos();
                updateItemsLeft();
            }
            
            // حذف المهمة
            function deleteTodo(id) {
                todos = todos.filter(todo => todo.id !== id);
                saveTodos();
                renderTodos();
                updateItemsLeft();
            }
            
            // تحديث عدد المهام المتبقية
            function updateItemsLeft() {
                const activeTodos = todos.filter(todo => !todo.completed).length;
                itemsLeft.textContent = `${activeTodos} ${activeTodos === 1 ? 'item left ' : 'item left '}`;
            }
            
            // مسح المهام المكتملة
            function clearCompleted() {
                todos = todos.filter(todo => !todo.completed);
                saveTodos();
                renderTodos();
                updateItemsLeft();
            }
            
            // تصفية المهام
            function setFilter(filter) {
                currentFilter = filter;
                
                filterBtns.forEach(btn => {
                    if (btn.dataset.filter === filter) {
                        btn.classList.add('active');
                    } else {
                        btn.classList.remove('active');
                    }
                });
                
                renderTodos();
            }
            
            // وظائف السحب والإفلات
            function handleDragStart(e) {
                draggedItem = this;
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/html', this.innerHTML);
                this.style.opacity = '0.4';
            }
            
            function handleDragOver(e) {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                return false;
            }
            
            function handleDrop(e) {
                e.stopPropagation();
                
                if (draggedItem !== this) {
                    const draggedId = parseInt(draggedItem.dataset.id);
                    const targetId = parseInt(this.dataset.id);
                    
                    const draggedIndex = todos.findIndex(todo => todo.id === draggedId);
                    const targetIndex = todos.findIndex(todo => todo.id === targetId);
                    
                    // إعادة ترتيب المصفوفة
                    const [removed] = todos.splice(draggedIndex, 1);
                    todos.splice(targetIndex, 0, removed);
                    
                    saveTodos();
                    renderTodos();
                }
                
                return false;
            }
            
            function handleDragEnd() {
                this.style.opacity = '1';
            }
            
            // مستمعي الأحداث
            todoInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addTodo(this.value);
                }
            });
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    setFilter(this.dataset.filter);
                });
            });
            
            clearCompletedBtn.addEventListener('click', clearCompleted);
            
            themeToggle.addEventListener('click', function() {
                document.body.classList.toggle('light-theme');
                this.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
            });
            
            // بدء التطبيق
            init();
       
  
  
  
  
  
  
  
  
  
  
  
  