
import React, { useEffect, useState } from "react";
import "../styles/AdminBedManagement.css";

const defaultBeds = [
  { id: 1, bedNumber: "B101", room: "Room 101", status: "Available" },
  { id: 2, bedNumber: "B102", room: "Room 101", status: "Occupied" },
  { id: 3, bedNumber: "B201", room: "Room 201", status: "Available" },
  { id: 4, bedNumber: "B202", room: "Room 201", status: "Occupied" },
  { id: 5, bedNumber: "B301", room: "Room 301", status: "Available" },
  { id: 6, bedNumber: "B302", room: "Room 301", status: "Available" }
];

function AdminBedManagement() {
  const [beds, setBeds] = useState(() => {
    const savedBeds = localStorage.getItem("guestHouseBeds");
    return savedBeds ? JSON.parse(savedBeds) : defaultBeds;
  });

  const [bedNumber, setBedNumber] = useState("");
  const [room, setRoom] = useState("");
  const [status, setStatus] = useState("Available");
  const [editId, setEditId] = useState(null);

  // Save bed details in localStorage
  useEffect(() => {
    localStorage.setItem("guestHouseBeds", JSON.stringify(beds));
  }, [beds]);

  const availableCount = beds.filter(
    (bed) => bed.status === "Available"
  ).length;

  const occupiedCount = beds.filter(
    (bed) => bed.status === "Occupied"
  ).length;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bedNumber.trim() || !room.trim()) {
      alert("Please enter bed number and room name.");
      return;
    }

    const duplicate = beds.some(
      (bed) =>
        bed.bedNumber.toLowerCase() === bedNumber.trim().toLowerCase() &&
        bed.id !== editId
    );

    if (duplicate) {
      alert("This bed number already exists.");
      return;
    }

    if (editId !== null) {
      setBeds((previous) =>
        previous.map((bed) =>
          bed.id === editId
            ? {
                ...bed,
                bedNumber: bedNumber.trim(),
                room: room.trim(),
                status
              }
            : bed
        )
      );

      alert("Bed details updated successfully.");
    } else {
      setBeds((previous) => [
        ...previous,
        {
          id: Date.now(),
          bedNumber: bedNumber.trim(),
          room: room.trim(),
          status
        }
      ]);

      alert("New bed added successfully.");
    }

    resetForm();
  };

  const handleEdit = (bed) => {
    setEditId(bed.id);
    setBedNumber(bed.bedNumber);
    setRoom(bed.room);
    setStatus(bed.status);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this bed?")) {
      setBeds((previous) => previous.filter((bed) => bed.id !== id));

      if (editId === id) {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setEditId(null);
    setBedNumber("");
    setRoom("");
    setStatus("Available");
  };

  const handleStatusChange = (id, newStatus) => {
    setBeds((previous) =>
      previous.map((bed) =>
        bed.id === id ? { ...bed, status: newStatus } : bed
      )
    );
  };

  return (
    <div className="admin-bed-container">
      <h2>Bed Management</h2>
      <p>Add, update and manage guest house bed availability.</p>

      <div className="admin-bed-summary">
        <div className="admin-bed-summary-card">
          <h3>Total Beds</h3>
          <h2>{beds.length}</h2>
        </div>

        <div className="admin-bed-summary-card">
          <h3>Available Beds</h3>
          <h2 className="bed-available">{availableCount}</h2>
        </div>

        <div className="admin-bed-summary-card">
          <h3>Occupied Beds</h3>
          <h2 className="bed-occupied">{occupiedCount}</h2>
        </div>
      </div>

      <div className="admin-bed-form-card">
        <h3>{editId !== null ? "Edit Bed" : "Add New Bed"}</h3>

        <form onSubmit={handleSubmit}>
          <label>Bed Number</label>
          <input
            type="text"
            placeholder="Example: B401"
            value={bedNumber}
            onChange={(e) => setBedNumber(e.target.value)}
            required
          />

          <label>Room Name</label>
          <input
            type="text"
            placeholder="Example: Room 401"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            required
          />

          <label>Bed Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
          </select>

          <div className="admin-bed-form-actions">
            <button type="submit">
              {editId !== null ? "Update Bed" : "Add Bed"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-bed-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-bed-list">
        <h3>All Beds</h3>

        {beds.length === 0 ? (
          <p>No beds added yet.</p>
        ) : (
          <div className="admin-bed-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Bed Number</th>
                  <th>Room</th>
                  <th>Status</th>
                  <th>Update Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {beds.map((bed) => (
                  <tr key={bed.id}>
                    <td>{bed.bedNumber}</td>
                    <td>{bed.room}</td>
                    <td>
                      <span
                        className={`admin-bed-status ${bed.status.toLowerCase()}`}
                      >
                        {bed.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={bed.status}
                        onChange={(e) =>
                          handleStatusChange(bed.id, e.target.value)
                        }
                      >
                        <option value="Available">Available</option>
                        <option value="Occupied">Occupied</option>
                      </select>
                    </td>
                    <td>
                      <div className="admin-bed-actions">
                        <button onClick={() => handleEdit(bed)}>
                          Edit
                        </button>

                        <button
                          className="delete-bed-button"
                          onClick={() => handleDelete(bed.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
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

export default AdminBedManagement;
