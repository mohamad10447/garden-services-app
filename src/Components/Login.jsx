import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { LoginUser } from "../ApiServices/LoginUser";
import { signInWithGitHub } from "../ApiServices/Github";

import { signInWithGoogle } from "../ApiServices/GoogleAuth";
import "../CSS/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email.trim().length === 0 || password.trim().length === 0) {
      setStatus("All fields are required!");
      return;
    }

    const loginResponse = await LoginUser(email, password);

    if (loginResponse.success) {
      setStatus("Login successful!");

      // Redirect based on role
      if (loginResponse.role === "admin") {
        navigate("/AdminDashboard");
      } else {
        navigate("/Home");
      }
    } else {
      setStatus(loginResponse.message);
    }
  };

  const handleGoogleLogin = async () => {
    const result = await signInWithGoogle();
    if (result.success) {
      setStatus("Login successful!");

      // Redirect based on role (assuming Google users are clients by default)
      if (result.role === "admin") {
        navigate("/AdminDashboard");
      } else {
        navigate("/Home");
      }
    } else {
      setStatus(result.message);
    }
  };

  const handleGithubLogin = async () => {
    const result = await signInWithGitHub();
    if (result.success) {
      setStatus("Login successful!");

      // Redirect based on role (assuming GitHub users are clients by default)
      if (result.role === "admin") {
        navigate("/admin/sales");
      } else {
        navigate("/Home");
      }
    } else {
      setStatus(result.message);
    }
  };

  return (
    <form className="form" onSubmit={handleLogin}>
      <div className="flex-column">
        <label htmlFor="email">Email</label>
      </div>
      <div className="inputForm">
        <label htmlFor="email">
          <Mail size={20} />
        </label>
        <input
          placeholder="Enter your Email"
          id="email"
          className="input"
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="flex-column">
        <label htmlFor="pass">Password</label>
      </div>
      <div className="inputForm">
        <label htmlFor="pass">
          <Lock size={20} />
        </label>
        <input
          placeholder="Enter your Password"
          className="input"
          id="pass"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex-row">
        <Link to="/ForgotPassword" className="span">
          Forgot password?
        </Link>
      </div>

      <button className="button-submit" type="submit">
        Log in
      </button>

      <p className="status">{status}</p>

      <p className="p line">Or With</p>

      <div className="flex-row">
        <button
          className="btn google"
          onClick={handleGoogleLogin}
          type="button"
        >
          <img src="../Images/Google.png" alt="" loading="lazy" />
          <span>Google</span>
        </button>

        <button
          className="btn github"
          onClick={handleGithubLogin}
          type="button"
        >
          <img src="../Images/Github.png" alt="" loading="lazy" />
          <span>GitHub</span>
        </button>
      </div>

      <p className="p">
        Don't have an account? <Link to="/Register">Register</Link>
      </p>
    </form>
  );
};

export default Login;
