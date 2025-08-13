document.addEventListener('DOMContentLoaded', function() {
    const todoList = document.getElementById('todoList');

    todoList.addEventListener('change', function(e) {
        if (e.target.classList.contains('todo-checkbox')) {
            const tdTask = e.target.closest('tr').querySelector('.todo-task');
            if (e.target.checked) {
                if (!tdTask.querySelector('del')) {
                    tdTask.innerHTML = `<del>${tdTask.textContent}</del>`;
                }
            } else {
                const del = tdTask.querySelector('del');
                if (del) {
                    tdTask.textContent = del.textContent;
                }
            }
        }
    });
});
