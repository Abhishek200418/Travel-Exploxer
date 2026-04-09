package com.example.TravelExplorer.Repository;

import com.example.TravelExplorer.Model.Favorites;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FavoritesRepo extends JpaRepository<Favorites,Integer> {
}
