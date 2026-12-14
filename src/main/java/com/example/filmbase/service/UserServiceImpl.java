package com.example.filmbase.service;

import com.example.filmbase.Repositories.UserRepositorie;
import com.example.filmbase.service.UserService;
import com.example.filmbase.Entitys.User;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepositorie userRepository;

    @Override
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public List<User> getAllUser() {
        return userRepository.findAll();
    }
}
