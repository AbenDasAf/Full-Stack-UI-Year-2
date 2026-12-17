import React from 'react';
import { Link } from 'react-router-dom';

function Profile() {

    // Temporary student information
    const student = {
        name: 'Student Name',
        email: 'student@gmail.com',
        phone: '050-1234567',
        role: 'Student'
    };

    return (
        <div className="profile-page">

            <h1>My Profile</h1>

            <div className="profile-card">

                <h2>{student.name}</h2>

                <p>Email: {student.email}</p>

                <p>Phone: {student.phone}</p>

                <p>Role: {student.role}</p>

                <Link to="/tasks">
                    Back to Tasks
                </Link>

            </div>

        </div>
    );
}

export default Profile;