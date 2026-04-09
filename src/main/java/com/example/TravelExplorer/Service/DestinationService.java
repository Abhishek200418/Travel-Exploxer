package com.example.TravelExplorer.Service;

import com.example.TravelExplorer.Model.Destinations;
import com.example.TravelExplorer.Repository.DestinationsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DestinationService {
    @Autowired
    private DestinationsRepo repo;

    public List<Destinations> GetDestinationsDetails(){
        return repo.findAll();
    }
    public  Destinations GetDestinationsById(int id){
        return repo.findById(id).orElse(null);
    }
}
