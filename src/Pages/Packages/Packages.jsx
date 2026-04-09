import React from "react";
import useGetPackages from "../../Hooks/PackagesHooks/useGetPackages";
import PackagesCard from "../../Components/Packagescard/PackagesCard";
import "./Packages.css";

function Packages(){

    const packages = useGetPackages();

    return(
        <div className="packages-container">

            <h1 className="packages-title">Travel Packages</h1>

            <div className="packages-grid">
                {packages.map((p)=>(
                    <PackagesCard
                        key={p.id}
                        pack={p}
                    />
                ))}
            </div>

        </div>
    )
}

export default Packages;