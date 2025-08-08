package com.eventhorizon.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.eventhorizon.dto.EventRequest;
import com.eventhorizon.model.Event;
import com.eventhorizon.repository.EventRepository;

@Service
public class EventService {
    @Autowired
    private EventRepository eventRepository;

    public List<Event>getAllEvents()
    {
        return eventRepository.findAll();
    }
    public Event getEventById(Long id)
    {
        return eventRepository.findById(id).orElseThrow(()->
        new RuntimeException("Event not found"));
    }

    public Event createEvent(EventRequest request, String organizerEmail)
    {
        Event event= new Event();
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setCategory(request.getCategory());
        event.setCapacity(request.getCapacity());
        event.setOrganizerEmail(organizerEmail);
         try {
            event.setEventDate(LocalDateTime.parse(request.getEventDate()));
        } catch (Exception e) {
            throw new RuntimeException("Invalid date format");
        }
        
        return eventRepository.save(event);
    }
}
