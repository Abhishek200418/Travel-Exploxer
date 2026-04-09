package com.example.TravelExplorer.Service;

import com.example.TravelExplorer.Model.Destinations;
import com.example.TravelExplorer.Model.Favorites;
import com.example.TravelExplorer.Repository.FavoritesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavoriteService {
    @Autowired
    private FavoritesRepo repo;

    public Favorites addFavorites(Favorites favorites){
       return repo.save(favorites);
    }
    public List<Favorites> GetAllFavorites(){
        return repo.findAll();
    }
    public void DeleteFav(int id){
        repo.deleteById(id);
    }
}
