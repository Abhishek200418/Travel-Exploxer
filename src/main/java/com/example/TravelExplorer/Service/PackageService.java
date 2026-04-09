package com.example.TravelExplorer.Service;

import com.example.TravelExplorer.Model.Package;
import com.example.TravelExplorer.Repository.PackageRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PackageService {
    @Autowired
    private PackageRepo repo;

    public List<Package> GetPackages(){
        return  repo.findAll();
    }
    public Package GetById(int id){
        return repo.findById(id).orElse(null);
    }
}
