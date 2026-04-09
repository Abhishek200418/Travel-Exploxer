package com.example.TravelExplorer.Repository;

import com.example.TravelExplorer.Model.Package;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PackageRepo extends JpaRepository<Package,Integer> {
}
