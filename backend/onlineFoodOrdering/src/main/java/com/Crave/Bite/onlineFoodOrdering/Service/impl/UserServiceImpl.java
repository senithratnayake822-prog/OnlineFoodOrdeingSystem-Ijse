package com.Crave.Bite.onlineFoodOrdering.Service.impl;

import jakarta.transaction.Transactional;
import com.Crave.Bite.onlineFoodOrdering.Service.UserService;
import com.Crave.Bite.onlineFoodOrdering.dao.UserDao;
import com.Crave.Bite.onlineFoodOrdering.dto.UserLoginDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserRegisterDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserResponseDTO;
import com.Crave.Bite.onlineFoodOrdering.entities.UserEntity;
import com.Crave.Bite.onlineFoodOrdering.entities.Role;
import com.Crave.Bite.onlineFoodOrdering.exception.DataNotFoundException;
import com.Crave.Bite.onlineFoodOrdering.util.ObjMapper;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserDao userDao;
    private final ObjMapper mapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void registerUser(UserRegisterDTO dto) {

        // Check if username or email already exists
        if (userDao.findByUsername(dto.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        if (userDao.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        UserEntity user = mapper.toUserEntity(dto);

        // Encrypt password
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        // Set default role
        user.setRole(Role.CUSTOMER);

        userDao.save(user);
    }

    @Override
    public UserResponseDTO loginUser(UserLoginDTO dto) {

        UserEntity user = userDao.findByUsername(dto.getUsername())
                .orElseThrow(() -> new DataNotFoundException("User not found"));

        // Check password
        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return mapper.toUserResponseDTO(user);
    }

    @Override
    public UserResponseDTO getUserById(Long userId) {

        UserEntity user = userDao.findById(userId)
                .orElseThrow(() -> new DataNotFoundException("User not found"));

        return mapper.toUserResponseDTO(user);
    }
}