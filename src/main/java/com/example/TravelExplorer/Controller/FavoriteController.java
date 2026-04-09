package com.example.TravelExplorer.Controller;

import com.example.TravelExplorer.Model.Favorites;
import com.example.TravelExplorer.Repository.FavoritesRepo;
import com.example.TravelExplorer.Service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5174/")
public class FavoriteController {
    @Autowired
    private FavoriteService service;
    @PostMapping("favorite")
    public Favorites AddFavorites(@RequestBody Favorites favorites){
        return service.addFavorites(favorites);
    }
    @GetMapping("favorite")
    public List<Favorites> GetAllFavorites(){
        return service.GetAllFavorites();
    }

    @DeleteMapping("favorite/{id}")
    public void  DeleteFav(@PathVariable int id){
        service.DeleteFav(id);
    }
}
