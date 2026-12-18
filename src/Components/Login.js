import { Link, useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Login Successful");
    e.target.reset();
    navigate("/dashboard");
  };
  return (
    <div className="login-page">
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>
          <input type="email" placeholder="Enter Email" required/>
          <input type="password" placeholder="Enter Password" required/>
          <button type="submit">Login</button>
          <p className="register-link">Don't have an account?</p>
          <Link to="/register">Register</Link>
        </form>
      </div>
    </div>
  );
}
export default Login;