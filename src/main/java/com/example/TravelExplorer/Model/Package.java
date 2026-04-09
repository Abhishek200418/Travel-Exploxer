package com.example.TravelExplorer.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Package {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String duration;
    private double price;
    private String Hotel;
    private String Transport;
    @ManyToOne
    @JoinColumn(name = "destinations_id")
    private Destinations destinations;
}
