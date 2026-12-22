export function validateRegisterForm(userData) {
    const errors = {};

    if (!userData.name || userData.name.trim() === "") {
        errors.name = 'Name is required to continue';
    }

    if (!userData.email || userData.email.trim() === "") {
        errors.email = 'Email is required to continue';
    }
    else if (!/\S+@\S+\.\S+/.test(userData.email)) {
        errors.email = 'Invalid email address';
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!userData.password) {
        errors.password = 'Password is required to continue';
    }
    else if (userData.password.length < 8) {
        errors.password = 'Password must be at least 8 characters to continue';
    }
    else if (!passwordRegex.test(userData.password)) {
        errors.password = 'Password must contain uppercase, lowercase, number and special character';
    }

    return errors;
}


export function validateLoginForm(userData) {
    const errors = {};

    if (!userData.email || userData.email.trim() === "") {
        errors.email = 'Email is required to continue';
    }
    else if (!/\S+@\S+\.\S+/.test(userData.email)) {
        errors.email = 'Invalid email address';
    }

    if (!userData.password) {
        errors.password = 'Password is required to continue';
    }

    return errors;
}


export function validateTaskForm(taskData) {
    const errors = {};

    if (!taskData.title || taskData.title.trim() === "") {
        errors.title = 'Task title is required';
    }

    if (!taskData.description || taskData.description.trim() === "") {
        errors.description = 'Description is required';
    }

    if (!taskData.dueDate) {
        errors.dueDate = 'Due date is required';
    }
    else if (isNaN(Date.parse(taskData.dueDate))) {
        errors.dueDate = 'Invalid date';
    }

    if (!taskData.priority) {
        errors.priority = 'Priority is required';
    }
    else if (!['Low', 'Medium', 'High'].includes(taskData.priority)) {
        errors.priority = 'Invalid priority';
    }

    return errors;
}