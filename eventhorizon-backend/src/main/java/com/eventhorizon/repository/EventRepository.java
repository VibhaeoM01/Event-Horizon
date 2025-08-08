package com.eventhorizon.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventhorizon.model.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
	List<Event> findByOrganizerEmail(String organizerEmail);

    List<Event> findByEventDateAfter(LocalDateTime date);

    List<Event> findByCategory(String category);
}
