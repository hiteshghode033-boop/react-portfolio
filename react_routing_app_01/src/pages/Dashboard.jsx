
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

import './Dashboard.css';

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("isLoggedIn");

        navigate("/login");

    };

    return (

        <>
            <Navbar />

            <div className="dashboard-container">

                <div className="dashboard-card">

                    <h2>Welcome to Dashboard!</h2>

                    <h4>Hello, {user.name}</h4>

                    <p>Email: {user.email}</p>

                    <button
                        onClick={handleLogout}
                        className="logout-btn"
                    >
                        Logout
                    </button>

                </div>

            </div>
        </>
    );
}

export default Dashboard;
