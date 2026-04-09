package com.example.TravelExplorer.Repository;

import com.example.TravelExplorer.Model.Destinations;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DestinationsRepo extends JpaRepository<Destinations,Integer> {
}
