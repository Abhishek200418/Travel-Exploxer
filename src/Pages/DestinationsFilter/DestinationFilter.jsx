import React from "react";
import useDestinationFilter from "../../Hooks/DestinationHooks/useDestinationFilter";
import DestinationFilterPanel from "../../Components/DestinationCard/DestinationFilterPanel";
import "./DestinationFilter.css";

function DestinationFilter(){

  const { filter, search, setSearch } = useDestinationFilter();

  return (
    <div className="filter-container">

      <h1 className="filter-title">Find Your Destination</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by name or country"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-grid">
        {filter.map((destination) => (
          <DestinationFilterPanel
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>

    </div>
  );
}

export default DestinationFilter;