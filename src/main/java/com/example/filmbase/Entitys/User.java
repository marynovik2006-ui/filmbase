package com.example.filmbase.Entitys;

import com.example.filmbase.Entitys.CinemaUser;
import com.example.filmbase.Entitys.FriendRelationship;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users") // "user" - зарезервированное слово в некоторых БД
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Лучше IDENTITY для MySQL
    private Integer id;

    @JsonIgnore
    @OneToMany(mappedBy = "users")
    private Set<CinemaUser> cinemaUsers;

    @JsonIgnore
    @OneToMany(mappedBy = "usersone")
    private Set<FriendRelationship> friendRelationships1;

    @JsonIgnore
    @OneToMany(mappedBy = "userstwo")
    private Set<FriendRelationship> friendRelationships2;

    private String email;
    private String login;
    private String password;
    private Boolean showotherfilms;
    private Boolean showforaddr;
}