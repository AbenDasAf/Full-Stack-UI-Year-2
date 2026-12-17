import React from 'react';
function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
return (
        <div className="task-card">

            <div className="task-header">
                <h3>{task.title}</h3>

                <span>
                    {task.completed ? 'Completed' : 'Pending'}
                </span>
            </div>

            <p>{task.description}</p>

            <div className="task-details">
                <p>Due date: {task.dueDate}</p>
                <p>Priority: {task.priority}</p>
                <p>Day type: {task.dayType}</p>
            </div>

            <div className="task-actions">

                <button onClick={() => onToggleComplete(task.id)}>
                    {task.completed ? 'Mark as Pending' : 'Complete'}
                </button>

                <button onClick={() => onEdit(task)}>
                    Edit
                </button>

                <button onClick={() => onDelete(task.id)}>
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskCard;
