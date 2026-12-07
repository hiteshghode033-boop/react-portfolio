
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Our Application</h1>
      <p>This is the Home Page.</p>

      <Link to="/login">Go to Login</Link>
    </div>
  );
}

export default Home;