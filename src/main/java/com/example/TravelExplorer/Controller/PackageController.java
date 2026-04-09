package com.example.TravelExplorer.Controller;

import com.example.TravelExplorer.Model.Package;
import com.example.TravelExplorer.Service.PackageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5174/")
public class PackageController {
    @Autowired
    private PackageService service;
    @GetMapping("packages")
    public List<Package> getAllPackages(){
        return service.GetPackages();
    }
    @GetMapping("packages/{id}")
    public Package getPackageById(@PathVariable int id){
        return service.GetById(id);
    }
}
