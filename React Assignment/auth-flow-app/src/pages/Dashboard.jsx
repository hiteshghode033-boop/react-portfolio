
import { Navigate, useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem("isAuthenticated");

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  if (isAuthenticated !== "true") {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h1>Welcome to Dashboard!</h1>
      <p>You have successfully logged in.</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
