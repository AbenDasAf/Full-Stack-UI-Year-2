const STORAGE_KEY = "tasks";


export function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}


export function AddTask(task) {
    const tasks = getTasks();

    tasks.push(task);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    return tasks;
}


export function updateTask(id, updatedTask) {
    const tasks = getTasks();

    const updatedTasks = tasks.map(task =>
        task.id === id ? updatedTask : task
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));

    return updatedTasks;
}


export function deleteTask(id) {
    const tasks = getTasks();

    const updatedTasks = tasks.filter(task =>
        task.id !== id
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));

    return updatedTasks;
}