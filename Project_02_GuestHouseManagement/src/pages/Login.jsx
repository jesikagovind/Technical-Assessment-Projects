
import React, { useState } from "react";
import "../styles/Login.css";

import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

function Login() {

  const [role, setRole] = useState("User");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    setRole("User");
  };

  if (isLoggedIn) {

    if (role === "Admin") {
      return <AdminDashboard onLogout={handleLogout} />;
    }

    return (
      <UserDashboard
        email={email}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Guest House Management</h1>

        <p>Welcome! Please login to continue.</p>

        <form onSubmit={handleLogin}>

          <label>Select Role</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

      </div>

    </div>
  );
}

export default Login;
