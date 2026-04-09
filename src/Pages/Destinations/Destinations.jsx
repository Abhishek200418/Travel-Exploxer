import React from "react";
import DestinationCard from "../../Components/DestinationCard/DestinationCard";
import useDestinationDetails from "../../Hooks/DestinationHooks/UseDestinationDetails";
import "./Destinationpage.css";

function Destinations(){

    const destination = useDestinationDetails();

    return(
        <div className="destinations-container">

            <h1 className="destinations-title">Destinations</h1>

            <div className="destinations-grid">

                {destination.map((t)=>(
                    <DestinationCard
                        key={t.id}
                        destination={t}
                    />
                ))}

            </div>

        </div>
    )
}

export default Destinations;