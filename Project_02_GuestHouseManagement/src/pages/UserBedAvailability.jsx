
import React, { useEffect, useState } from "react";
import "../styles/UserBedAvailability.css";

const defaultBeds = [
  { id: 1, bedNumber: "B101", room: "Room 101", status: "Available" },
  { id: 2, bedNumber: "B102", room: "Room 101", status: "Occupied" },
  { id: 3, bedNumber: "B201", room: "Room 201", status: "Available" },
  { id: 4, bedNumber: "B202", room: "Room 201", status: "Occupied" },
  { id: 5, bedNumber: "B301", room: "Room 301", status: "Available" },
  { id: 6, bedNumber: "B302", room: "Room 301", status: "Available" }
];

function UserBedAvailability() {
  const [beds, setBeds] = useState(() => {
    const savedBeds = localStorage.getItem("guestHouseBeds");
    return savedBeds ? JSON.parse(savedBeds) : defaultBeds;
  });

  // Reload latest bed details when the page is opened
  useEffect(() => {
    const loadBeds = () => {
      const savedBeds = localStorage.getItem("guestHouseBeds");
      setBeds(savedBeds ? JSON.parse(savedBeds) : defaultBeds);
    };

    loadBeds();

    // Listen for changes from another browser tab
    window.addEventListener("storage", loadBeds);

    return () => {
      window.removeEventListener("storage", loadBeds);
    };
  }, []);

  const availableCount = beds.filter(
    (bed) => bed.status === "Available"
  ).length;

  const occupiedCount = beds.filter(
    (bed) => bed.status === "Occupied"
  ).length;

  return (
    <div className="bed-container">
      <h2>Bed Availability</h2>
      <p>Check the current availability of guest house beds.</p>

      <div className="bed-summary">
        <div className="bed-summary-card">
          <h3>Total Beds</h3>
          <h2>{beds.length}</h2>
        </div>

        <div className="bed-summary-card">
          <h3>Available Beds</h3>
          <h2 className="available-text">{availableCount}</h2>
        </div>

        <div className="bed-summary-card">
          <h3>Occupied Beds</h3>
          <h2 className="occupied-text">{occupiedCount}</h2>
        </div>
      </div>

      <div className="bed-grid">
        {beds.length === 0 ? (
          <p>No beds are currently available.</p>
        ) : (
          beds.map((bed) => (
            <div className="bed-card" key={bed.id}>
              <h3>{bed.bedNumber}</h3>
              <p>{bed.room}</p>

              <span className={`bed-status ${bed.status.toLowerCase()}`}>
                {bed.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserBedAvailability;
