import React from "react";
import { Link } from "react-router-dom";
import "./Navigation.css";

function Navigation(){
    return(
        <nav className="navbar">
            <h2 className="logo">Travel App</h2>

            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/destinations">Destinations</Link></li>
                <li><Link to="/favoriate">Favorites</Link></li>
                <li><Link to="/packages">Packages</Link></li>
                <li><Link to="/destinationsFilter">Find Destination</Link></li>
            </ul>
        </nav>
    )
}

export default Navigation;