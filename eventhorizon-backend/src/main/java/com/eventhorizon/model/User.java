package com.eventhorizon.model; // what is this and  should it be written manually? or I saw in java we wirte few class names and things are auto imported, is it a part of same thing or what?? lets go deeper about this

import jakarta.persistence.*;    //JPA annotations   , used for mapping Java classes to database tables.
import java.time.LocalDateTime;

 
import lombok.Data;  // this is used to set/get the data, without writing the functions

 
@Entity
@Data  // to use LOMBOK
@Table(name="users") // hey whats this man? like what do you mean by name="users"
//These are JPA annotations (Java Persistence API) used for mapping Java classes to database tables.
public class User{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique=true, nullable=false)
    private String email;

    @Column(nullable=false)
    private String password;

    @Column(nullable = false)
    private String name;

    private LocalDateTime createdAt;
 // is createdAt a userdefined or predefined variable
    public User() //Explain the use of constructor in this
    {
        this.createdAt=LocalDateTime.now();
    }
    public User(String email, String password, String name) {
    this(); // Call default constructor first (sets createdAt)
    this.email = email;
    this.password = password;
    this.name = name;
}

    // hey what is this get and setId  I am eager to know about this thing, didn't know about this before, do we always need to write when we make models? or what???
    
    //Java uses the principle of encapsulation — you keep variables private and access them via getters/setters.
    
    // public Long getId() {return id;}
    // public void setId(Long id) {this.id=id;}

    // public String getEmail() {return email;}
    // public void setEmail(String email) {this.email=email;}

    // public String getName() {return name;}
    // public void setName(String name) {this.name=name;}
    // // Is LocalDateTime a data type? as I noticed the syntax  // Yes its a datatype

    // /* public datatype getfn() {return  ;}
    // public void setfn(datatype  ){this.  =  ;}
    // */ ;
    // public LocalDateTime getCreatedAt() {return createdAt;}
    // public void setCreatedAt(LocalDateTime createdAt) {this.createdAt=createdAt;}
}