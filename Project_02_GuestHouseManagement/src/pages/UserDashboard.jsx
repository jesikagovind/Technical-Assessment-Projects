
import React, { useState } from "react";
import "../styles/Dashboard.css";

import UserCleaningSchedule from "./UserCleaningSchedule";
import UserWashingMachine from "./UserWashingMachine";
import UserBedAvailability from "./UserBedAvailability";
import UserGuestHouseLocation from "./UserGuestHouseLocation";
import UserIssueManagement from "./UserIssueManagement";

function UserDashboard({ email, onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");

  const activities = [
    {
      title: "Kitchen Cleaning",
      description: "Check your weekly cleaning schedule.",
      page: "cleaning"
    },
    {
      title: "Washing Machine",
      description: "Check machine availability.",
      page: "washing"
    },
    {
      title: "Bed Availability",
      description: "View available and occupied beds.",
      page: "beds"
    },
    {
      title: "Raise an Issue",
      description: "Report maintenance problems.",
      page: "issues"
    },
    {
      title: "Guest House Location",
      description: "View guest house address.",
      page: "location"
    }
  ];

  const handleNavigation = (page) => {
    setActivePage(page);
  };

  // Common header and back button
  const renderModule = (component) => (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Guest House Management</h1>
          <p>User Panel</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <button
          className="back-button"
          onClick={() => handleNavigation("dashboard")}
        >
          ← Back to Dashboard
        </button>

        {component}
      </main>
    </div>
  );

  // Kitchen Cleaning
  if (activePage === "cleaning") {
    return renderModule(<UserCleaningSchedule />);
  }

  // Washing Machine
  if (activePage === "washing") {
    return renderModule(<UserWashingMachine email={email} />);
  }

  // Bed Availability
  if (activePage === "beds") {
    return renderModule(<UserBedAvailability />);
  }

  // Guest House Location
  if (activePage === "location") {
    return renderModule(<UserGuestHouseLocation />);
  }

  // Issue Management
  if (activePage === "issues") {
    return renderModule(<UserIssueManagement email={email} />);
  }

  // Main User Dashboard
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Guest House Management</h1>
          <p>User Dashboard</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h2>Welcome!</h2>
        <p>{email}</p>

        <div className="stats-grid">
          {activities.map((item) => (
            <div className="stat-card" key={item.page}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <button onClick={() => handleNavigation(item.page)}>
                {item.page === "cleaning"
                  ? "View Schedule"
                  : item.page === "washing"
                  ? "Manage Machine"
                  : item.page === "beds"
                  ? "View Beds"
                  : item.page === "location"
                  ? "View Location"
                  : "Report an Issue"}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
