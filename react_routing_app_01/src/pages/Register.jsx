import { useForm } from 'react-hook-form';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Register() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const password = watch("password");

  const navigate = useNavigate();

  const onSubmit = (data) => {

    localStorage.setItem("user", JSON.stringify(data));

    alert("Registration Successful!");

    navigate("/login");

};

  return (

    <>
    <Navbar/>

    <div className="auth-card">

      <div className="auth-header">
        <div className="auth-icon">👤</div>
        <h2>Create Account</h2>
        <p>Register to get started</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            className="form-control custom-input"
            placeholder="Enter your full name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required"
              }
            })}
          />
          <small className="error-text">
            {errors.name?.message}
          </small>
        </div>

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
          <small className="error-text1">
            {errors.email?.message}
          </small>
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            className="form-control custom-input"
            placeholder="Enter 10 digit mobile number"
            {...register("mobile", {
              required: "Mobile number is required",
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: "Enter valid 10 digit mobile number"
              }
            })}
          />
          <small className="error-text">
            {errors.mobile?.message}
          </small>
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            className="form-control custom-input"
            placeholder="Create password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Minimum 8 characters required"
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
                message: "Use uppercase, lowercase, number and special character"
              }
            })}
          />
          <small className="error-text">
            {errors.password?.message}
          </small>
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            className="form-control custom-input"
            placeholder="Confirm your password"
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: value =>
                value === password || "Passwords do not match"
            })}
          />
          <small className="error-text">
            {errors.confirmPassword?.message}
          </small>
        </div>

        <button type="submit" className="auth-btn">
          Create Account
        </button>

      </form>

      <p className="auth-footer">
        Already have an account? Please register first and then log in.
      </p>

    </div>
    </>
  );
}

export default Register;
