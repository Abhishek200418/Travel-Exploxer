import React from "react";
import "./Home.css";
import { useNavigate} from "react-router-dom";
function Home(){
    const navigate = useNavigate();
    const handleNavigation=()=>{
        navigate("/destinations")
    }
    return(
        <div className="home-container">

            <div className="home-content">

                <h1 className="home-title">
                    Welcome to Travel Explorer 🌍
                </h1>

                <p className="home-description">
                    Discover amazing destinations around the world. 
                    Explore travel packages, save your favorite places, 
                    and plan your dream vacation with ease.
                </p>

                <p className="home-description">
                    Our platform helps you find the best destinations 
                    based on country, category, price, and rating.
                </p>

                <button className="explore-btn" onClick={handleNavigation}>
                    Explore Destinations
                </button>

            </div>

        </div>
    )
}

export default Home;