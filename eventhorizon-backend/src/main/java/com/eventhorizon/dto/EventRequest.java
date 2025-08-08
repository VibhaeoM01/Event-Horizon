package com.eventhorizon.dto;
import lombok.*;
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EventRequest {
    private String title;
    private String description;
    private String eventDate;     // Will convert to LocalDateTime
    private String location;
    private String category;
    private Integer capacity;
}