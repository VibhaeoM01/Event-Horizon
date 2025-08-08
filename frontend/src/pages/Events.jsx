
import React, { useState, useEffect } from "react";
import "./Events.css";
import eventService from "../services/eventService";
import authService from "../services/authService";

const genreOptions = ["Music", "Technology", "Art", "Business", "Literature", "Food", "Sports", "Other"];

const Events = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showHostForm, setShowHostForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    city: "",
    date: "",
    genre: "Music",
    price: "",
    desc: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await eventService.getAllEvents();
        // Map backend fields to frontend fields
        setEvents(
          data.map(ev => ({
            id: ev.id,
            title: ev.title,
            city: ev.location,
            date: ev.eventDate ? ev.eventDate.split("T")[0] : "",
            genre: ev.category,
            price: ev.capacity || 0, // You may want to use a price field if available
            desc: ev.description
          }))
        );
      } catch (err) {
        setError("Failed to load events");
      }
      setLoading(false);
    };
    fetchEvents();
  }, []);

  const handleHostEvent = async (e) => {
    e.preventDefault();
    setError("");
    const user = authService.getUser();
    if (!user || !user.email) {
      setError("You must be logged in to host an event.");
      return;
    }
    const eventData = {
      title: form.title,
      description: form.desc,
      eventDate: form.date,
      location: form.city,
      category: form.genre,
      capacity: Number(form.price), // Using capacity as price for now
    };
    try {
      const newEvent = await eventService.createEvent(eventData, user.email);
      setEvents([
        {
          id: newEvent.id,
          title: newEvent.title,
          city: newEvent.location,
          date: newEvent.eventDate ? newEvent.eventDate.split("T")[0] : "",
          genre: newEvent.category,
          price: newEvent.capacity || 0,
          desc: newEvent.description
        },
        ...events,
      ]);
      setForm({ title: "", city: "", date: "", genre: "Music", price: "", desc: "" });
      setShowHostForm(false);
    } catch (err) {
      setError("Failed to host event");
    }
  };

  return (
    <div className="events-main">
      <div className="events-header">
        <h2>Events</h2>
        <button className="host-btn" onClick={() => setShowHostForm((v) => !v)}>
          {showHostForm ? "Close" : "Host an Event"}
        </button>
      </div>
      {error && <div style={{ color: "#d32f2f", marginBottom: 12 }}>{error}</div>}
      {showHostForm && (
        <form className="host-form" onSubmit={handleHostEvent}>
          <input
            type="text"
            placeholder="Event Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="City"
            value={form.city}
            onChange={e => setForm({ ...form, city: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            required
          />
          <select
            value={form.genre}
            onChange={e => setForm({ ...form, genre: e.target.value })}
          >
            {genreOptions.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Ticket Price (INR)"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
            min="0"
          />
          <textarea
            placeholder="Event Description"
            value={form.desc}
            onChange={e => setForm({ ...form, desc: e.target.value })}
            required
          />
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      )}
      {loading ? (
        <div>Loading events...</div>
      ) : !selectedEvent ? (
        <div className="events-list">
          {events.map(ev => (
            <div className="event-card" key={ev.id}>
              <h3>{ev.title}</h3>
              <p><b>City:</b> {ev.city}</p>
              <p><b>Date:</b> {ev.date}</p>
              <p><b>Genre:</b> {ev.genre}</p>
              <p><b>Price:</b> ₹{ev.price}</p>
              <p>{ev.desc}</p>
              <button className="details-btn" onClick={() => setSelectedEvent(ev)}>
                View Details
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="event-details">
          <button className="back-btn" onClick={() => setSelectedEvent(null)}>&larr; Back to Events</button>
          <h2>{selectedEvent.title}</h2>
          <p><b>City:</b> {selectedEvent.city}</p>
          <p><b>Date:</b> {selectedEvent.date}</p>
          <p><b>Genre:</b> {selectedEvent.genre}</p>
          <p><b>Price:</b> ₹{selectedEvent.price}</p>
          <p>{selectedEvent.desc}</p>
          <button className="pay-btn">Proceed to Payment</button>
        </div>
      )}
    </div>
  );
};

export default Events;
