package com.example.filmbase.Entitys;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class FriendRelationship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "userone")
    private User usersone;

    @ManyToOne
    @JoinColumn(name = "usertwo")
    private User userstwo;

    private boolean status;
}