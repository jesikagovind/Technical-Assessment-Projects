
import React, { useEffect, useState } from "react";
import "../styles/KitchenCleaning.css";

const defaultSchedules = [
  {
    id: 1,
    employee: "Arun Kumar",
    employeeId: "EMP001",
    date: "2026-12-16",
    task: "Kitchen Floor Cleaning",
    status: "Pending",
    photo: ""
  },
  {
    id: 2,
    employee: "Priya",
    employeeId: "EMP002",
    date: "2026-12-17",
    task: "Kitchen Utensils Cleaning",
    status: "Completed",
    photo: ""
  },
  {
    id: 3,
    employee: "Rahul",
    employeeId: "EMP003",
    date: "2026-12-18",
    task: "Kitchen Shelf Cleaning",
    status: "Pending",
    photo: ""
  }
];

function KitchenCleaningManagement() {
  const [schedules, setSchedules] = useState(() => {
    const saved = localStorage.getItem("guestHouseCleaningSchedules");
    return saved ? JSON.parse(saved) : defaultSchedules;
  });

  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem("guestHouseCleaningRequests");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    employee: "",
    employeeId: "",
    date: "",
    task: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Save schedules
  useEffect(() => {
    localStorage.setItem(
      "guestHouseCleaningSchedules",
      JSON.stringify(schedules)
    );
  }, [schedules]);

  // Save reschedule requests
  useEffect(() => {
    localStorage.setItem(
      "guestHouseCleaningRequests",
      JSON.stringify(requests)
    );
  }, [requests]);

  // Refresh data when another tab changes localStorage
  useEffect(() => {
    const loadData = () => {
      const savedSchedules = localStorage.getItem(
        "guestHouseCleaningSchedules"
      );
      const savedRequests = localStorage.getItem(
        "guestHouseCleaningRequests"
      );

      if (savedSchedules) setSchedules(JSON.parse(savedSchedules));
      if (savedRequests) setRequests(JSON.parse(savedRequests));
    };

    window.addEventListener("storage", loadData);

    return () => window.removeEventListener("storage", loadData);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.employee.trim() ||
      !formData.employeeId.trim() ||
      !formData.date ||
      !formData.task.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (editingId !== null) {
      setSchedules((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, ...formData }
            : item
        )
      );

      alert("Cleaning schedule updated successfully!");
      setEditingId(null);
    } else {
      const newSchedule = {
        id: Date.now(),
        ...formData,
        status: "Pending",
        photo: ""
      };

      setSchedules((previous) => [...previous, newSchedule]);
      alert("Cleaning task assigned successfully!");
    }

    resetForm();
  };

  const handleEdit = (schedule) => {
    setFormData({
      employee: schedule.employee,
      employeeId: schedule.employeeId,
      date: schedule.date,
      task: schedule.task
    });

    setEditingId(schedule.id);
  };

  const handleStatusChange = (id, status) => {
    setSchedules((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this schedule?")) {
      setSchedules((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    }
  };

  // Approve a reschedule request
  const handleApproveRequest = (request) => {
    const scheduleExists = schedules.some(
      (item) => item.id === request.taskId
    );

    if (!scheduleExists) {
      alert("The original cleaning schedule could not be found.");
      return;
    }

    if (
      !window.confirm(
        `Approve the new date ${request.newDate} for ${request.task}?`
      )
    ) {
      return;
    }

    setSchedules((previous) =>
      previous.map((item) =>
        item.id === request.taskId
          ? { ...item, date: request.newDate }
          : item
      )
    );

    setRequests((previous) =>
      previous.map((item) =>
        item.id === request.id
          ? { ...item, status: "Approved" }
          : item
      )
    );

    alert("Request approved! Cleaning schedule date updated.");
  };

  // Reject a reschedule request
  const handleRejectRequest = (id) => {
    if (!window.confirm("Are you sure you want to reject this request?")) {
      return;
    }

    setRequests((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Rejected" }
          : item
      )
    );

    alert("Reschedule request rejected.");
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      employee: "",
      employeeId: "",
      date: "",
      task: ""
    });
  };

  return (
    <div className="cleaning-container">
      <h2>Kitchen Cleaning Schedule Management</h2>
      <p>Assign and monitor weekly kitchen cleaning activities.</p>

      {/* Assign or Edit Schedule */}
      <div className="cleaning-form-card">
        <h3>
          {editingId !== null
            ? "Reschedule Cleaning Task"
            : "Assign Cleaning Task"}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="cleaning-form-grid">
            <div>
              <label>Employee Name</label>
              <input
                type="text"
                name="employee"
                value={formData.employee}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </div>

            <div>
              <label>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="Enter employee ID"
                required
              />
            </div>

            <div>
              <label>Cleaning Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Cleaning Task</label>
              <input
                type="text"
                name="task"
                value={formData.task}
                onChange={handleChange}
                placeholder="Enter cleaning task"
                required
              />
            </div>
          </div>

          <div className="cleaning-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Schedule" : "Assign Task"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Weekly Schedule */}
      <div className="cleaning-table-card">
        <h3>Weekly Cleaning Schedule</h3>

        <div className="table-responsive">
          <table className="cleaning-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Cleaning Task</th>
                <th>Status</th>
                <th>Completion Proof</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {schedules.length === 0 ? (
                <tr>
                  <td colSpan="7">No cleaning schedules available.</td>
                </tr>
              ) : (
                schedules.map((schedule) => (
                  <tr key={schedule.id}>
                    <td>{schedule.employee}</td>
                    <td>{schedule.employeeId}</td>
                    <td>{schedule.date}</td>
                    <td>{schedule.task}</td>

                    <td>
                      <select
                        value={schedule.status}
                        onChange={(e) =>
                          handleStatusChange(schedule.id, e.target.value)
                        }
                        className={`status-select ${schedule.status.toLowerCase()}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    <td>
                      {schedule.photo ? (
                        <a
                          href={schedule.photo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={schedule.photo}
                            alt="Cleaning completion proof"
                            style={{
                              width: "85px",
                              height: "65px",
                              objectFit: "cover",
                              borderRadius: "6px"
                            }}
                          />
                        </a>
                      ) : (
                        "No photo uploaded"
                      )}
                    </td>

                    <td>
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(schedule)}
                      >
                        Reschedule
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(schedule.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reschedule Requests */}
      <div className="cleaning-table-card">
        <h3>Cleaning Reschedule Requests</h3>

        <div className="table-responsive">
          <table className="cleaning-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Cleaning Task</th>
                <th>Current Date</th>
                <th>Requested Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="8">No reschedule requests received.</td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.employee}</td>
                    <td>{request.employeeId}</td>
                    <td>{request.task}</td>
                    <td>{request.currentDate}</td>
                    <td>{request.newDate}</td>
                    <td>{request.reason}</td>
                    <td>{request.status}</td>

                    <td>
                      {request.status === "Pending" ? (
                        <>
                          <button
                            className="edit-button"
                            onClick={() => handleApproveRequest(request)}
                          >
                            Approve
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleRejectRequest(request.id)}
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span>{request.status}</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default KitchenCleaningManagement;
