package com.example.filmbase.Controllers;



import com.example.filmbase.Entitys.Cinema;
import com.example.filmbase.Repositories.CinameRepositorie;
import com.example.filmbase.Repositories.CinemaHallRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cinema")
@CrossOrigin(origins = "*")
public class CinemaController {

    @Autowired
    private CinameRepositorie cinemaRepository;

    @PostMapping("/add")
    public Cinema addCinema(@RequestBody Cinema cinema) {
        return cinemaRepository.save(cinema);
    }

    @GetMapping("/all")
    public List<Cinema> getAllCinema() {
        return cinemaRepository.findAll();
    }
}



