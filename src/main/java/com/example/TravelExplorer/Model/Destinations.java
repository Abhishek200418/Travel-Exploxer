package com.example.TravelExplorer.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
public class Destinations {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String Country;
    private String Category;
    private double price;
    private double rating;
    private String description;
    @OneToMany(mappedBy = "destinations")
    @JsonIgnore
    private List<Favorites>favorites;
    @OneToMany(mappedBy = "destinations")
    @JsonIgnore
    private List<Package> packages;
}
