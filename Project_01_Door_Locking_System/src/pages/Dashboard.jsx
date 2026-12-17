
import React, { useEffect, useState } from "react";

function Dashboard() {

  const [employees, setEmployees] = useState([]);

  // Load employee records from LocalStorage
  useEffect(() => {
    const loadEmployees = () => {
      const savedEmployees = localStorage.getItem("employees");

      if (savedEmployees) {
        setEmployees(JSON.parse(savedEmployees));
      } else {
        setEmployees([
          {
            id: 1,
            employeeId: "EMP001",
            accessStatus: "Allowed",
          },
          {
            id: 2,
            employeeId: "EMP002",
            accessStatus: "Not Allowed",
          },
        ]);
      }
    };

    loadEmployees();

    // Refresh statistics when returning to dashboard
    window.addEventListener("focus", loadEmployees);

    return () => {
      window.removeEventListener("focus", loadEmployees);
    };
  }, []);

  // Calculate dashboard statistics
  const totalEmployees = employees.length;

  const allowedEmployees = employees.filter(
    (emp) => emp.accessStatus === "Allowed"
  ).length;

  const deniedEmployees = employees.filter(
    (emp) => emp.accessStatus === "Not Allowed"
  ).length;

  const registeredRFID = employees.filter(
    (emp) => emp.rfid && emp.rfid.trim() !== ""
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2>DoorAccess</h2>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          <a className="active" href="/dashboard">Dashboard</a>
          <a href="/employees">Employees</a>
          <a href="/access-history">Access History</a>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, Administrator!</p>
          </div>

          <div className="admin-profile">
            <span>👤</span>
            <strong>Admin</strong>
          </div>
        </header>

        <section className="dashboard-welcome">
          <h2>Employee Access Overview</h2>
          <p>
            Monitor employees and manage door access permissions.
          </p>
        </section>

        {/* Dynamic Summary Cards */}
        <section className="summary-grid">

          <div className="summary-card blue">
            <div className="card-icon">👥</div>
            <p>Total Employees</p>
            <h2>{totalEmployees}</h2>
            <span>Registered employees</span>
          </div>

          <div className="summary-card green">
            <div className="card-icon">🔓</div>
            <p>Allowed Access</p>
            <h2>{allowedEmployees}</h2>
            <span>Employees can access</span>
          </div>

          <div className="summary-card red">
            <div className="card-icon">🔒</div>
            <p>Access Denied</p>
            <h2>{deniedEmployees}</h2>
            <span>Employees restricted</span>
          </div>

          <div className="summary-card purple">
            <div className="card-icon">💳</div>
            <p>Registered RFID Cards</p>
            <h2>{registeredRFID}</h2>
            <span>Registered RFID records</span>
          </div>

        </section>

        <section className="dashboard-info">
          <h3>System Information</h3>
          <p>
            Manage employee records and control door access
            permissions from one place.
          </p>
        </section>

      </main>

    </div>
  );
}

export default Dashboard;
