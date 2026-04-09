package com.example.TravelExplorer.Controller;

import com.example.TravelExplorer.Model.Destinations;
import com.example.TravelExplorer.Service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5174/")
public class DestinationController {
    @Autowired
    private DestinationService service;
@GetMapping("destinations")
   public List<Destinations> GetAllDestinations(){
       return  service.GetDestinationsDetails();
   }
@GetMapping("destinations/{id}")
   public Destinations GetDestinationsByID(@PathVariable int id){
    return service.GetDestinationsById(id);
   }
}
