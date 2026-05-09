package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class UserRegisterDTO {

    private String username;

    private String email;

    private String phoneNumber;

    private String password;

}