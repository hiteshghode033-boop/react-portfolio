
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Login() {

  const navigate = useNavigate();

  // Get registered user from Local Storage
  const user = JSON.parse(localStorage.getItem("user"));

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {

    // Check whether user is registered
    if (!user) {
      setError("root", {
        message: "Please register first!"
      });
      return;
    }

    // Check email and password
    if (
      data.email.toLowerCase() === user.email.toLowerCase() &&
      data.password === user.password
    ) {

      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful!");

      navigate("/dashboard");

    }
    else {

      setError("root", {
        message: "Invalid email or password"
      });

    }

  };

  return (
    <>
      <Navbar />

      <div className="auth-card">

        <div className="auth-header">

          <div className="auth-icon">🔐</div>

          <h2>Welcome Back!</h2>

          <p>Please login to your account</p>

        </div>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              className="form-control custom-input"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email"
                }
              })}
            />

            <small className="error-text">
              {errors.email?.message}
            </small>

          </div>

          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              className="form-control custom-input"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required"
              })}
            />

            <small className="error-text">
              {errors.password?.message}
            </small>

          </div>

          {errors.root && (
            <div className="alert alert-danger">
              {errors.root.message}
            </div>
          )}

          <button type="submit" className="auth-btn">
            Login
          </button>

        </form>

        <div className="auth-footer">

          Don't have an account?

          <button
            type="button"
            className="register-link"
            onClick={() => navigate("/register")}
          >
            Register Here
          </button>

        </div>

      </div>
    </>
  );
}

export default Login;
