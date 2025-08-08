package com.eventhorizon.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor // // Jackson can now create empty object and populate it
@AllArgsConstructor
public class LoginRequest {
    private String email;
    private String password;


    // IT IS DONE BY @NoArgsConstructor, THIS DEFAULT CONSTRUCTOR DESRIALIZES, WHICH MEANS,   
    //Deserialization = Converting JSON text → Java Object
    // public LoginRequest(){} // what do you mean by deserailizration


    // IT IS DONE BY   @AllArgsConstructor
    // public LoginRequest(String email, String password)
    // {
        // this.email=email;
        // this.password=password;
    // }

}
