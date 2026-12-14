package com.example.filmbase.Repositories;

import com.example.filmbase.Entitys.CinemaHall;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CinemaHallRepository extends JpaRepository<CinemaHall, Integer> {
}


