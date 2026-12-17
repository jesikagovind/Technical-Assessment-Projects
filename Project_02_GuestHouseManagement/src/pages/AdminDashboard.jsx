
import React, { useState } from "react";
import UserManagement from "./UserManagement";
import KitchenCleaningManagement from "./KitchenCleaningManagement";
import AdminWashingMachine from "./AdminWashingMachine";
import "../styles/Dashboard.css";
import AdminBedManagement from "./AdminBedManagement";
import AdminIssueManagement from "./AdminIssueManagement";

function AdminDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");

  const stats = [
    { title: "Total Users", value: 25 },
    { title: "Available Beds", value: 8 },
    { title: "Occupied Beds", value: 12 },
    { title: "Pending Cleaning", value: 3 },
    { title: "Total Issues", value: 10 },
    { title: "Resolved Issues", value: 6 }
  ];

  const modules = [
    {
      title: "User Management",
      description: "Add, edit, search and manage employees.",
      page: "users",
      button: "Manage Users"
    },
    {
      title: "Kitchen Cleaning",
      description: "Manage weekly kitchen cleaning schedules.",
      page: "cleaning",
      button: "Manage Cleaning"
    },
    {
      title: "Washing Machine",
      description: "Monitor washing machine usage and history.",
      page: "washing",
      button: "Monitor Machine"
    },
    {
      title: "Bed Management",
      description: "Manage bed assignments and availability.",
      page: "beds",
      button: "Manage Beds"
    },
    {
      title: "Issue Management",
      description: "View complaints and manage HR communication.",
      page: "issues",
      button: "Manage Issues"
    }
  ];

  // User Management
  if (activePage === "users") {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Guest House Management</h1>
            <p>Admin Panel</p>
          </div>
          <button onClick={onLogout}>Logout</button>
        </header>

        <main className="dashboard-content">
          <button
            className="back-button"
            onClick={() => setActivePage("dashboard")}
          >
            ← Back to Dashboard
          </button>
          <UserManagement />
        </main>
      </div>
    );
  }

  // Kitchen Cleaning
  if (activePage === "cleaning") {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Guest House Management</h1>
            <p>Admin Panel</p>
          </div>
          <button onClick={onLogout}>Logout</button>
        </header>

        <main className="dashboard-content">
          <button
            className="back-button"
            onClick={() => setActivePage("dashboard")}
          >
            ← Back to Dashboard
          </button>
          <KitchenCleaningManagement />
        </main>
      </div>
    );
  }

  // Washing Machine
  if (activePage === "washing") {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Guest House Management</h1>
            <p>Admin Panel</p>
          </div>
          <button onClick={onLogout}>Logout</button>
        </header>

        <main className="dashboard-content">
          <button
            className="back-button"
            onClick={() => setActivePage("dashboard")}
          >
            ← Back to Dashboard
          </button>
          <AdminWashingMachine />
        </main>
      </div>
    );
  }

  // Bed Management
if (activePage === "beds") {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Guest House Management</h1>
          <p>Admin Panel</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <button
          className="back-button"
          onClick={() => setActivePage("dashboard")}
        >
          ← Back to Dashboard
        </button>

        <AdminBedManagement />
      </main>
    </div>
  );
}

if (activePage === "issues") {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Guest House Management</h1>
          <p>Admin Panel</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <button
          className="back-button"
          onClick={() => setActivePage("dashboard")}
        >
          ← Back to Dashboard
        </button>

        <AdminIssueManagement />
      </main>
    </div>
  );
}
  // Main Admin Dashboard
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Guest House Management</h1>
          <p>Admin Dashboard</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h2>Welcome, Admin!</h2>
        <p>Manage your guest house activities from here.</p>

        {/* Dashboard Statistics */}
        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <h3>{item.title}</h3>
              <h1>{item.value}</h1>
            </div>
          ))}
        </div>

        {/* Management Modules */}
        <section className="admin-modules">
          <h2>Management Modules</h2>

          <div className="stats-grid">
            {modules.map((module) => (
              <div className="stat-card" key={module.page}>
                <h3>{module.title}</h3>
                <p>{module.description}</p>

                
<button onClick={() => setActivePage(module.page)}>
  {module.button}
</button>

              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
