package com.Crave.Bite.onlineFoodOrdering.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class UserLoginDTO {

    private String username;

    private String password;
}