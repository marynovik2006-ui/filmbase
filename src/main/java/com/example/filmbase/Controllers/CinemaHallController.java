package com.example.filmbase.Controllers;
import com.example.filmbase.Entitys.CinemaHall;
import com.example.filmbase.Repositories.CinemaHallRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/halls")
@CrossOrigin(origins = "*")
public class CinemaHallController {

    @Autowired
    private CinemaHallRepository cinemaHallRepository;

    @PostMapping("/add")
    public CinemaHall addHall(@RequestBody CinemaHall cinemaHall) {
        return cinemaHallRepository.save(cinemaHall);
    }

    @GetMapping("/all")
    public List<CinemaHall> getAllHalls() {
        return cinemaHallRepository.findAll();
    }
}

