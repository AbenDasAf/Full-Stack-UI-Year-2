import { useApp } from '../context/AppContext';

function Profile() {

    const { currentUser, logout } = useApp();

    return (
        <div>
            <h1>My Profile</h1>

            {currentUser && (
                <>
                    <p>Name: {currentUser.name}</p>
                    <p>Email: {currentUser.email}</p>
                    <button onClick={logout}>Logout</button>
                </>
            )}
        </div>
    );
}

export default Profile;