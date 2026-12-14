package com.example.filmbase.Entitys;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class CinemaHall {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String hallName;
    private int seatsCount;

    @JsonIgnore
    @OneToMany(mappedBy = "cinemaHalls")
    private Set<CinemaUser> cinemaUsers;
}
