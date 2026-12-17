
import React, { useEffect, useState } from "react";
import "../styles/UserWashingMachine.css";

function UserWashingMachine({ email }) {
  const [machineStatus, setMachineStatus] = useState(
    () => localStorage.getItem("guestHouseMachineStatus") || "Available"
  );

  const [currentUser, setCurrentUser] = useState(
    () => localStorage.getItem("guestHouseMachineUser") || "-"
  );

  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("guestHouseMachineHistory") || "[]")
  );

  // Save shared data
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
      alert("Washing machine is already in use!");
      return;
    }

    const user = email || "Guest User";

    setMachineStatus("In Use");
    setCurrentUser(user);

    setHistory((previous) => [
      {
        id: Date.now(),
        user,
        action: "Started using machine",
        time: new Date().toLocaleString()
      },
      ...previous
    ]);

    alert("Washing machine started successfully!");
  };

  // Release machine
  const handleRelease = () => {
    if (machineStatus === "Available") {
      alert("Machine is already available.");
      return;
    }

    if (currentUser !== (email || "Guest User")) {
      alert("You cannot release a machine being used by someone else. Please contact Admin.");
      return;
    }

    setHistory((previous) => [
      {
        id: Date.now(),
        user: currentUser,
        action: "Released machine",
        time: new Date().toLocaleString()
      },
      ...previous
    ]);

    setMachineStatus("Available");
    setCurrentUser("-");

    alert("Washing machine released successfully!");
  };

  return (
    <div className="washing-container">
      <h2>Washing Machine Management</h2>
      <p>Check machine availability and manage your usage.</p>

      <div className="washing-card">
        <h3>Washing Machine 01</h3>

        <p>
          Status:
          <span
            className={`machine-status ${
              machineStatus === "Available" ? "available" : "in-use"
            }`}
          >
            {machineStatus}
          </span>
        </p>

        {machineStatus === "In Use" && (
          <p>
            <strong>Currently used by:</strong> {currentUser}
          </p>
        )}

        {machineStatus === "Available" ? (
          <button onClick={handleStart}>Start Using Machine</button>
        ) : (
          <button
            className="release-button"
            onClick={handleRelease}
            disabled={currentUser !== (email || "Guest User")}
          >
            Release Machine
          </button>
        )}
      </div>

      <div className="washing-history">
        <h3>Usage History</h3>

        {history.length === 0 ? (
          <p>No usage history available.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Date &amp; Time</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td>{item.user}</td>
                  <td>{item.action}</td>
                  <td>{item.time || item.dateTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default UserWashingMachine;
