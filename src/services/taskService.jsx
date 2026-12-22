let tasks = [];

export function getTasks() 
{
    return tasks;
}

export function AddTask(tasks) {

    tasks.push(task)
    return tasks;
}

export function updateTask(id, updatedTask) {
    tasks = tasks.map(task =>
        task.id === id ? updatedTask : task
    );
}

export function deleteTask(id) {
    tasks = tasks.filter(task =>
        task.id !== id
    );
}