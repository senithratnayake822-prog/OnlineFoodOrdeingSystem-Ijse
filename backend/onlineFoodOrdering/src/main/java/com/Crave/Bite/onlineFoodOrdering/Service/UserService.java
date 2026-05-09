package com.Crave.Bite.onlineFoodOrdering.Service;

import com.Crave.Bite.onlineFoodOrdering.dto.UserLoginDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserRegisterDTO;
import com.Crave.Bite.onlineFoodOrdering.dto.UserResponseDTO;

public interface UserService {

    void registerUser(UserRegisterDTO dto);

    UserResponseDTO loginUser(UserLoginDTO dto);

    UserResponseDTO getUserById(Long userId);
}