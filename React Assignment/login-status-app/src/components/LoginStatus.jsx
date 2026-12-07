import { useState } from "react";

function LoginStatus() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>Login Status</h1>

      {isLoggedIn && <h2>You are logged in</h2>}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

    </div>
  );
}

export default LoginStatus;