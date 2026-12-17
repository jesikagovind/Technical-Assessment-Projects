
import React, { useEffect, useState } from "react";
import "../styles/AdminWashingMachine.css";

function AdminWashingMachine() {
  const [machineStatus, setMachineStatus] = useState(() => {
    return localStorage.getItem("guestHouseMachineStatus") || "Available";
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem("guestHouseMachineUser") || "-";
  });

  const [history, setHistory] = useState(() => {
    return JSON.parse(
      localStorage.getItem("guestHouseMachineHistory") || "[]"
    );
  });

  // Save shared machine details
  useEffect(() => {
    localStorage.setItem("guestHouseMachineStatus", machineStatus);
    localStorage.setItem("guestHouseMachineUser", currentUser);
    localStorage.setItem(
      "guestHouseMachineHistory",
      JSON.stringify(history)
    );
  }, [machineStatus, currentUser, history]);

  // Start machine
  const handleStart = () => {
    if (machineStatus === "In Use") {
      alert("Machine is already in use.");
      return;
    }

    const user = "Admin";

    setMachineStatus("In Use");
    setCurrentUser(user);

    setHistory((previous) => [
      {
        id: Date.now(),
        user,
        action: "Machine Started by Admin",
        dateTime: new Date().toLocaleString()
      },
      ...previous
    ]);

    alert("Machine started successfully.");
  };

  // Release machine
  const handleRelease = () => {
    if (machineStatus === "Available") {
      alert("Machine is already available.");
      return;
    }

    setHistory((previous) => [
      {
        id: Date.now(),
        user: currentUser,
        action: "Machine Released by Admin",
        dateTime: new Date().toLocaleString()
      },
      ...previous
    ]);

    setMachineStatus("Available");
    setCurrentUser("-");

    alert("Machine released successfully.");
  };

  return (
    <div className="admin-washing-container">
      <h2>Washing Machine Monitoring</h2>
      <p>Monitor machine availability and usage activities.</p>

      <div className="admin-machine-card">
        <h3>Washing Machine 01</h3>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`admin-machine-status ${
              machineStatus === "Available" ? "available" : "in-use"
            }`}
          >
            {machineStatus}
          </span>
        </p>

        <p>
          <strong>Currently Used By:</strong> {currentUser}
        </p>

        <div className="admin-machine-actions">
          <button
            className="admin-start-button"
            onClick={handleStart}
            disabled={machineStatus === "In Use"}
          >
            Start Machine
          </button>

          <button
            className="admin-release-button"
            onClick={handleRelease}
            disabled={machineStatus === "Available"}
          >
            Release Machine
          </button>
        </div>
      </div>

      <div className="admin-machine-history">
        <h3>Machine Usage History</h3>

        {history.length === 0 ? (
          <p>No machine activity recorded yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Activity</th>
                  <th>Date &amp; Time</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.user}</td>
                    <td>{item.action}</td>
                    <td>{item.dateTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminWashingMachine;
