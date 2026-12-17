
import React from "react";
import "../styles/UserGuestHouseLocation.css";

function UserGuestHouseLocation() {
  const address =
    "Near Kanyakumari Beach, Kanniyakumari, Tamil Nadu, India";

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <div className="location-container">
      <h2>Guest House Location</h2>

      <p>
        Find the guest house location and get directions easily.
      </p>

      <div className="location-card">
        <h3>Guest House Address</h3>

        <p><strong>Location:</strong> Guest House (Demo)</p>

        <p>
          <strong>Address:</strong> {address}
        </p>

        <p><strong>District:</strong> Kanniyakumari</p>

        <p><strong>State:</strong> Tamil Nadu</p>

        <p><strong>Country:</strong> India</p>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="map-button"
        >
          Get Directions
        </a>
      </div>

      <div className="location-map">
        <h3>Location on Map</h3>

        <iframe
          title="Guest House Location Map"
          src={embedUrl}
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: "10px" }}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default UserGuestHouseLocation;
