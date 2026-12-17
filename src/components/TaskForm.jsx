import React, { useState, useEffect } from 'react';

function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [dayType, setDayType] = useState('Weekday');
    const [error, setError] = useState('');

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setDueDate(editingTask.dueDate);
            setPriority(editingTask.priority);
            setDayType(editingTask.dayType);
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Task title is required');
            return;
        }

        if (!description.trim()) {
            setError('Task description is required');
            return;
        }

        if (!dueDate) {
            setError('Please select a due date');
            return;
        }

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            dueDate,
            priority,
            dayType,
            completed: editingTask ? editingTask.completed : false
        };

        if (editingTask) {
            onUpdateTask({
                ...taskData,
                id: editingTask.id
            });
        } else {
            onAddTask({
                ...taskData,
                id: Date.now()
            });
        }

        setTitle('');
        setDescription('');
        setDueDate('');
        setPriority('Medium');
        setDayType('Weekday');
        setError('');
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">

            <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>

            <label>Task Title</label>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
            />

            <label>Description</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description"
            />

            <label>Due Date</label>
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
            />

            <label>Priority</label>
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>

            <label>Day Type</label>
            <select
                value={dayType}
                onChange={(e) => setDayType(e.target.value)}
            >
                <option value="Weekday">Weekday</option>
                <option value="Weekend">Weekend</option>
            </select>

            {error && <p className="error">{error}</p>}

            <button type="submit">
                {editingTask ? 'Update Task' : 'Add Task'}
            </button>

            {editingTask && (
                <button type="button" onClick={onCancelEdit}>
                    Cancel
                </button>
            )}

        </form>
    );
}

export default TaskForm;