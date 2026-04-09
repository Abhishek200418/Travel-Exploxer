import React from "react";
import "./PackagesCard.css";

function PackagesCard({ pack }){

    return(
        <div className="package-card">

            <p><b>Duration:</b> {pack.duration}</p>

            <p><b>Price:</b> {pack.price}</p>

            <p><b>Hotel:</b> {pack.Hotel}</p>

            <p><b>Transport:</b> {pack.Transport}</p>

        </div>
    )
}

export default PackagesCard;