
import React, { useEffect, useState } from "react";
import "../styles/AdminIssueManagement.css";

function AdminIssueManagement() {
  const [issues, setIssues] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [hrEmail, setHrEmail] = useState("");
  const [hrResponse, setHrResponse] = useState("");
  const [resolution, setResolution] = useState("");

  useEffect(() => {
    const savedIssues = JSON.parse(
      localStorage.getItem("guestHouseIssues") || "[]"
    );
    setIssues(savedIssues);
  }, []);

  const saveIssues = (updatedIssues) => {
    localStorage.setItem(
      "guestHouseIssues",
      JSON.stringify(updatedIssues)
    );

    setIssues(updatedIssues);

    if (selectedIssue) {
      const updatedSelected = updatedIssues.find(
        (issue) => issue.id === selectedIssue.id
      );

      setSelectedIssue(updatedSelected || null);
    }
  };

  const updateStatus = (id, status) => {
    const updatedIssues = issues.map((issue) =>
      issue.id === id ? { ...issue, status } : issue
    );

    saveIssues(updatedIssues);
  };

  const openIssue = (issue) => {
    setSelectedIssue(issue);
    setHrResponse(issue.hrResponse || "");
    setResolution(issue.resolution || "");
    setHrEmail(issue.hrEmail || "");
  };

  const forwardToHR = () => {
    if (!selectedIssue) return;

    if (!hrEmail.trim()) {
      alert("Please enter the HR email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(hrEmail.trim())) {
      alert("Please enter a valid HR email address.");
      return;
    }

    if (selectedIssue.status === "Resolved") {
      alert("This issue is already resolved.");
      return;
    }

    const subject = `Guest House Issue: ${selectedIssue.title}`;

    const body =
      `Issue: ${selectedIssue.title}\n` +
      `Category: ${selectedIssue.category}\n` +
      `Reported By: ${selectedIssue.name}\n` +
      `User Email: ${selectedIssue.email}\n` +
      `Description: ${selectedIssue.description}\n` +
      `Reported Date: ${selectedIssue.dateTime}`;

    const mailtoLink =
      `mailto:${hrEmail.trim()}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const updatedIssues = issues.map((issue) =>
      issue.id === selectedIssue.id
        ? {
            ...issue,
            hrEmail: hrEmail.trim(),
            forwardedAt: new Date().toLocaleString(),
            status: "Forwarded to HR"
          }
        : issue
    );

    saveIssues(updatedIssues);

    window.location.href = mailtoLink;

    alert(
      "HR email draft opened. Please send the email from your email application."
    );
  };

  const saveHRDetails = () => {
    if (!selectedIssue) return;

    if (!hrResponse.trim() && !resolution.trim()) {
      alert("Please enter an HR response or resolution.");
      return;
    }

    const updatedIssues = issues.map((issue) =>
      issue.id === selectedIssue.id
        ? {
            ...issue,
            hrResponse,
            resolution,
            status: resolution.trim()
              ? "Resolved"
              : issue.status
          }
        : issue
    );

    localStorage.setItem(
      "guestHouseIssues",
      JSON.stringify(updatedIssues)
    );

    setIssues(updatedIssues);
    setSelectedIssue(null);

    alert("HR response and resolution saved successfully!");
  };

  const pendingCount = issues.filter(
    (issue) => issue.status !== "Resolved"
  ).length;

  const resolvedCount = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  return (
    <div className="admin-issues">
      <h2>Issue Management</h2>

      <p>
        View complaints, manage issue status and coordinate with HR.
      </p>

      <div className="issue-stats">
        <div className="issue-stat-card">
          <h3>Total Issues</h3>
          <h2>{issues.length}</h2>
        </div>

        <div className="issue-stat-card">
          <h3>Pending Issues</h3>
          <h2>{pendingCount}</h2>
        </div>

        <div className="issue-stat-card">
          <h3>Resolved Issues</h3>
          <h2>{resolvedCount}</h2>
        </div>
      </div>

      {selectedIssue && (
        <div className="issue-details">
          <h3>Issue Details</h3>

          <p><strong>Reported By:</strong> {selectedIssue.name}</p>
          <p><strong>Email:</strong> {selectedIssue.email}</p>
          <p><strong>Category:</strong> {selectedIssue.category}</p>
          <p><strong>Title:</strong> {selectedIssue.title}</p>
          <p><strong>Description:</strong> {selectedIssue.description}</p>
          <p><strong>Date & Time:</strong> {selectedIssue.dateTime}</p>
          <p><strong>Current Status:</strong> {selectedIssue.status}</p>

          {selectedIssue.photo && (
            <div>
              <strong>Uploaded Issue Photo:</strong>
              <br />
              <img
                src={selectedIssue.photo}
                alt="Issue"
                style={{
                  width: "200px",
                  maxWidth: "100%",
                  marginTop: "10px",
                  borderRadius: "8px"
                }}
              />
            </div>
          )}

          {selectedIssue.forwardedAt && (
            <p>
              <strong>Forwarded At:</strong> {selectedIssue.forwardedAt}
            </p>
          )}

          <label>HR Email Address</label>
          <input
            type="email"
            placeholder="Enter HR email address"
            value={hrEmail}
            onChange={(e) => setHrEmail(e.target.value)}
          />

          <button
            className="forward-btn"
            onClick={forwardToHR}
            disabled={selectedIssue.status === "Resolved"}
          >
            Forward to HR
          </button>

          <label>HR Response</label>
          <textarea
            placeholder="Enter response received from HR"
            value={hrResponse}
            onChange={(e) => setHrResponse(e.target.value)}
          />

          <label>Resolution Details</label>
          <textarea
            placeholder="Enter how the issue was resolved"
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
          />

          <div className="issue-detail-actions">
            <button
              className="save-issue-btn"
              onClick={saveHRDetails}
            >
              Save HR Details
            </button>

            <button
              className="cancel-issue-btn"
              onClick={() => setSelectedIssue(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="issue-table-container">
        <h3>All Reported Issues</h3>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Category</th>
              <th>Issue</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Update Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.id}</td>
                <td>{issue.name}</td>
                <td>{issue.category}</td>
                <td>{issue.title}</td>
                <td>{issue.dateTime}</td>

                <td>
                  <span className="issue-status">
                    {issue.status}
                  </span>
                </td>

                <td>
                  <select
                    value={issue.status}
                    onChange={(e) =>
                      updateStatus(issue.id, e.target.value)
                    }
                  >
                    <option value="Submitted">Submitted</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Forwarded to HR">
                      Forwarded to HR
                    </option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </td>

                <td>
                  <button
                    className="view-issue-btn"
                    onClick={() => openIssue(issue)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {issues.length === 0 && (
          <p>No user complaints submitted yet.</p>
        )}
      </div>
    </div>
  );
}

export default AdminIssueManagement;
