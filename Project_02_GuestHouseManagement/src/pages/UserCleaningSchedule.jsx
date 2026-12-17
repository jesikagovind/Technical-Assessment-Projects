
import React, { useEffect, useState } from "react";
import "../styles/UserCleaningSchedule.css";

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

function UserCleaningSchedule() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("guestHouseCleaningSchedules");
    return saved ? JSON.parse(saved) : defaultSchedules;
  });

  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem("guestHouseCleaningRequests");
    return saved ? JSON.parse(saved) : [];
  });

  const [requestData, setRequestData] = useState({
    taskId: "",
    newDate: "",
    reason: ""
  });

  useEffect(() => {
    localStorage.setItem(
      "guestHouseCleaningSchedules",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(
      "guestHouseCleaningRequests",
      JSON.stringify(requests)
    );
  }, [requests]);

  useEffect(() => {
    const loadData = () => {
      const savedTasks = localStorage.getItem(
        "guestHouseCleaningSchedules"
      );
      const savedRequests = localStorage.getItem(
        "guestHouseCleaningRequests"
      );

      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedRequests) setRequests(JSON.parse(savedRequests));
    };

    window.addEventListener("storage", loadData);

    return () => window.removeEventListener("storage", loadData);
  }, []);

  const handlePhotoChange = (id, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setTasks((previous) =>
        previous.map((task) =>
          task.id === id
            ? { ...task, photo: reader.result }
            : task
        )
      );
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (id) => {
    const selectedTask = tasks.find((task) => task.id === id);

    if (!selectedTask || !selectedTask.photo) {
      alert("Please upload a completion photo first.");
      return;
    }

    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, status: "Completed" }
          : task
      )
    );

    alert("Cleaning completion submitted successfully!");
  };

  const handleRequestChange = (e) => {
    setRequestData({
      ...requestData,
      [e.target.name]: e.target.value
    });
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();

    const selectedTask = tasks.find(
      (task) => task.id === Number(requestData.taskId)
    );

    if (!selectedTask) {
      alert("Please select a cleaning task.");
      return;
    }

    if (selectedTask.status === "Completed") {
      alert("You cannot reschedule a completed task.");
      return;
    }

    const existingRequest = requests.find(
      (request) =>
        request.taskId === selectedTask.id &&
        request.status === "Pending"
    );

    if (existingRequest) {
      alert("A pending request already exists for this task.");
      return;
    }

    if (!requestData.newDate || !requestData.reason.trim()) {
      alert("Please enter the new date and reason.");
      return;
    }

    if (requestData.newDate === selectedTask.date) {
      alert("Please select a different date.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      taskId: selectedTask.id,
      task: selectedTask.task,
      employee: selectedTask.employee,
      employeeId: selectedTask.employeeId,
      currentDate: selectedTask.date,
      newDate: requestData.newDate,
      reason: requestData.reason.trim(),
      status: "Pending",
      requestedAt: new Date().toLocaleString()
    };

    setRequests((previous) => [...previous, newRequest]);

    setRequestData({
      taskId: "",
      newDate: "",
      reason: ""
    });

    alert("Reschedule request submitted successfully!");
  };

  return (
    <div className="user-cleaning-container">
      <h2>My Kitchen Cleaning Schedule</h2>
      <p>View your assigned tasks and submit completion proof.</p>

      <div className="user-cleaning-list">
        {tasks.length === 0 ? (
          <p>No cleaning tasks assigned yet.</p>
        ) : (
          tasks.map((task) => (
            <div className="user-cleaning-card" key={task.id}>
              <h3>{task.task}</h3>

              <p><strong>Assigned To:</strong> {task.employee}</p>
              <p><strong>Employee ID:</strong> {task.employeeId}</p>
              <p><strong>Cleaning Date:</strong> {task.date}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={`task-status ${task.status.toLowerCase()}`}>
                  {task.status}
                </span>
              </p>

              {task.status !== "Completed" && (
                <>
                  <label>Upload Completion Photo</label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handlePhotoChange(task.id, e.target.files[0])
                    }
                  />

                  {task.photo && (
                    <img
                      src={task.photo}
                      alt="Cleaning proof"
                      className="cleaning-proof-image"
                    />
                  )}

                  <button onClick={() => handleSubmit(task.id)}>
                    Submit Completion
                  </button>
                </>
              )}

              {task.status === "Completed" && (
                <div className="completed-message">
                  Cleaning completed and submitted!

                  {task.photo && (
                    <img
                      src={task.photo}
                      alt="Submitted cleaning proof"
                      className="cleaning-proof-image"
                    />
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="user-cleaning-card">
        <h3>Request Cleaning Schedule Change</h3>
        <p>Submit a request if you cannot complete your assigned task on the scheduled date.</p>

        <form onSubmit={handleRequestSubmit}>
          <label>Select Cleaning Task</label>

          <select
            name="taskId"
            value={requestData.taskId}
            onChange={handleRequestChange}
            required
          >
            <option value="">Select a task</option>

            {tasks.filter((task) => task.status !== "Completed").map((task) => (
              <option key={task.id} value={task.id}>
                {task.task} - {task.date}
              </option>
            ))}
          </select>

          <label>Requested New Date</label>

          <input
            type="date"
            name="newDate"
            value={requestData.newDate}
            onChange={handleRequestChange}
            min={new Date().toISOString().split("T")[0]}
            required
          />

          <label>Reason for Change</label>

          <textarea
            name="reason"
            value={requestData.reason}
            onChange={handleRequestChange}
            placeholder="Enter reason for rescheduling"
            rows="3"
            required
          />

          <button type="submit">Submit Reschedule Request</button>
        </form>
      </div>

      <div className="user-cleaning-card">
        <h3>My Reschedule Requests</h3>

        {requests.length === 0 ? (
          <p>No reschedule requests submitted yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request.id}>
              <h4>{request.task}</h4>
              <p><strong>Current Date:</strong> {request.currentDate}</p>
              <p><strong>Requested Date:</strong> {request.newDate}</p>
              <p><strong>Reason:</strong> {request.reason}</p>
              <p>
                <strong>Request Status:</strong> {request.status}
              </p>
              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserCleaningSchedule;
