
import React from "react";
import Employees from "./pages/Employees";
import AccessHistory from "./pages/AccessHistory";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

// Check login status when dashboard route renders
function ProtectedDashboard() {

  const isLoggedIn =
    localStorage.getItem("isAdminLoggedIn");

  return isLoggedIn === "true"
    ? <Dashboard />
    : <Navigate to="/" replace />;
}

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<ProtectedDashboard />}
        />

        <Route
          path="/employees"
          element={
           localStorage.getItem("isAdminLoggedIn") === "true"
           ? <Employees />
           : <Navigate to="/" replace />
        }
        />

        <Route
             path="/access-history"
             element={
             localStorage.getItem("isAdminLoggedIn") === "true"
             ? <AccessHistory />
             : <Navigate to="/" replace />
  }
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
