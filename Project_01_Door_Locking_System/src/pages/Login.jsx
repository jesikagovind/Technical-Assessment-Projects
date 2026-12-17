
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {

      localStorage.setItem("isAdminLoggedIn", "true");

      navigate("/dashboard");

    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-icon">🔐</div>

        <h1>Door Access Management</h1>

        <p className="login-subtitle">
          Admin Login
        </p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" className="login-button">
            Login
          </button>

        </form>

        <p className="login-footer">
          Employee Door Locking Access System
        </p>

      </div>

    </div>
  );
}

export default Login;
