import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import { useApp } from '../context/AppContext';

function TaskPage() {

    const { tasks, addNewTask, editTask, removeTask } = useApp();

    const [editingTask, setEditingTask] = useState(null);


    const handleAddTask = (newTask) => {
        addNewTask(newTask);
    };


    const handleEditTask = (task) => {
        setEditingTask(task);
    };


    const handleUpdateTask = (updatedTask) => {
        editTask(updatedTask.id, updatedTask);
        setEditingTask(null);
    };


    const handleDeleteTask = (id) => {
        removeTask(id);
    };


    const handleToggleComplete = (id) => {
        const task = tasks.find(task => task.id === id);

        if (task) {
            editTask(id, {
                ...task,
                completed: !task.completed
            });
        }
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