package com.eventhorizon.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhorizon.dto.EventRequest;
import com.eventhorizon.model.Event;
import com.eventhorizon.service.EventService;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {
    @Autowired
    private EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents()
    {
        List<Event> events=eventService.getAllEvents();
        return ResponseEntity.ok(events);
    } 
    
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEvent(@PathVariable Long id)
    {
        Event event=eventService.getEventById(id);
        return ResponseEntity.ok(event);
    }

    @PostMapping
    public ResponseEntity<Event> hostEvent(
        @RequestBody EventRequest request,
        @RequestHeader("User-Email") String userEmail){
            if(userEmail==null || userEmail.isEmpty())
            {
                return ResponseEntity.status(401).body(null);
            }
            Event event=eventService.createEvent(request, userEmail);
            return ResponseEntity.ok(event);
        }
    
}
