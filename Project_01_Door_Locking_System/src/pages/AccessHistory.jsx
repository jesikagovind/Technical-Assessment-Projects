
import React, { useEffect, useState } from "react";

function AccessHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem("accessHistory");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  return (
    <div className="dashboard-main">

      <div className="dashboard-header">
        <div>
          <h1>Access History</h1>
          <p>View employee access permission changes.</p>
        </div>
      </div>

      <div className="employee-table-container">
        <table className="employee-table">

          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Access Status</th>
              <th>Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {history.length > 0 ? (
              history.map((record) => (
                <tr key={record.id}>
                  <td>{record.employeeId}</td>
                  <td>{record.name}</td>
                  <td>
                    <span
                      className={
                        record.accessStatus === "Allowed"
                          ? "status-allowed"
                          : "status-denied"
                      }
                    >
                      {record.accessStatus}
                    </span>
                  </td>
                  <td>{record.dateTime}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No access history available.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default AccessHistory;
