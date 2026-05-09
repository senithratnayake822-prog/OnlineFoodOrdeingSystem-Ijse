package com.Crave.Bite.onlineFoodOrdering.controller;

import com.Crave.Bite.onlineFoodOrdering.dto.*;
import com.Crave.Bite.onlineFoodOrdering.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public void registerUser(@RequestBody UserRegisterDTO dto) {

        userService.registerUser(dto);
    }

    @PostMapping("/login")
    public UserResponseDTO loginUser(@RequestBody UserLoginDTO dto) {

        return userService.loginUser(dto);
    }

    @GetMapping("/{userId}")
    public UserResponseDTO getUser(@PathVariable Long userId) {

        return userService.getUserById(userId);
    }
}