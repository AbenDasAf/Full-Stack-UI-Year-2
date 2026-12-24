import React, { createContext, useContext, useState } from 'react';

import {
    getTasks,
    AddTask,
    updateTask,
    deleteTask
} from '../services/taskService';

import {
    getCurrentUser,
    loginUser,
    logoutUser,
    registerUser
} from '../services/authService';

const AppContext = createContext();

export function AppProvider({ children }) {

    const [tasks, setTasks] = useState(getTasks());
    const [currentUser, setCurrentUser] = useState(getCurrentUser());

    // Add task
    const addNewTask = (task) => {
        const updatedTasks = AddTask(task);
        setTasks(updatedTasks);
    };

    // Update task
    const editTask = (id, updatedTask) => {
        const updatedTasks = updateTask(id, updatedTask);
        setTasks(updatedTasks);
    };

    // Delete task
    const removeTask = (id) => {
        const updatedTasks = deleteTask(id);
        setTasks(updatedTasks);
    };

    // Register
    const register = (userData) => {
        return registerUser(userData);
    };

    // Login
    const login = (email, password) => {
        const result = loginUser(email, password);

        if (result.success) {
            setCurrentUser(getCurrentUser());
        }

        return result;
    };

    // Logout
    const logout = () => {
        logoutUser();
        setCurrentUser(null);
    };

    return (
        <AppContext.Provider value={{
            tasks,
            currentUser,
            addNewTask,
            editTask,
            removeTask,
            register,
            login,
            logout
        }}>
            {children}
        </AppContext.Provider>
    );
}

// Custom hook
export function useApp() {
    return useContext(AppContext);
}