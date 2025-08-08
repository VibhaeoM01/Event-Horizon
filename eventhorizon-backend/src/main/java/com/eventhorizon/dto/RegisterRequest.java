package com.eventhorizon.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor // // Jackson can now create empty object and populate it
@AllArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
}
