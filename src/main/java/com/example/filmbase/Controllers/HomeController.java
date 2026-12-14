package com.example.filmbase.Controllers;

import com.example.filmbase.Entitys.User;
import com.example.filmbase.Repositories.UserRepositorie;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "*") // Разрешаем запросы с React
public class HomeController {

    @Autowired
    private UserRepositorie userRepository;

    private User processorUser;

    @PostMapping("/add")
    public String adder(@RequestBody User user) {
        if (userRepository.findByLogin(user.getLogin()) != null) {
            return "Пользователь с таким логином уже зарегистрирован";
        }
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return "Пользователь с такой почтой уже зарегистрирован";
        }
        user.setShowforaddr(false);
        user.setShowotherfilms(false);
        userRepository.save(user);
        return "Новый пользователь успешно добавлен";
    }

    @PostMapping("/autorization")
    public String auth(@RequestBody User user) {
        User dbUser = userRepository.findByLogin(user.getLogin());

        if (dbUser != null && dbUser.getPassword().equals(user.getPassword())) {
            processorUser = dbUser;
            return "AUTH";
        } else {
            return "NOAUTH";
        }
    }
}