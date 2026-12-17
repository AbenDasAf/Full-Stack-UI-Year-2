import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

function TaskPage() {

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);

    // Add a new task
    const handleAddTask = (newTask) => {
        setTasks([...tasks, newTask]);
    };

    // Edit an existing task
    const handleEditTask = (task) => {
        setEditingTask(task);
    };

    // Update a task
    const handleUpdateTask = (updatedTask) => {
        setTasks(tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
        ));

        setEditingTask(null);
    };

    // Delete a task
    const handleDeleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    // Complete or uncomplete a task
    const handleToggleComplete = (id) => {
        setTasks(tasks.map((task) =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    return (
        <div className="task-page">

            <h1>My Task Manager</h1>

            <TaskForm
                onAddTask={handleAddTask}
                editingTask={editingTask}
                onUpdateTask={handleUpdateTask}
                onCancelEdit={() => setEditingTask(null)}
            />

            <TaskList
                tasks={tasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onToggleComplete={handleToggleComplete}
            />

        </div>
    );
}

export default TaskPage;