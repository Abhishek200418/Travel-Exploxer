import React from "react";
import "./Destination.css";
function DestinationFilterPanel({ destination }) {
  return (
    <div className="destination-card">

      <p><b>Name:</b> {destination.name}</p>

      <p><b>Country:</b> {destination.Country}</p>

      <p><b>Category:</b> {destination.Category}</p>

      <p><b>Price:</b> {destination.price}</p>

      <p><b>Rating:</b> {destination.rating}</p>

      <p><b>Description:</b> {destination.description}</p>

    </div>
  );
}

export default DestinationFilterPanel;