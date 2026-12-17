import React from 'react';
import TaskCard from './TaskCard';

function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {

    return (
        <div className="task-list">

            <h2>My Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks available. Add your first task!</p>
            ) : (

                tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggleComplete={onToggleComplete}
                    />
                ))

            )}

        </div>
    );
}

export default TaskList;