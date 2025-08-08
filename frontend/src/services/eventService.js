import authService from './authService';

const API_BASE_URL = 'http://localhost:8080/api';


const eventService = {
  // Get all events (public)
  async getAllEvents() {
    const response = await fetch(`${API_BASE_URL}/events`);
    if (!response.ok) {
      throw new Error('Failed to fetch events');
    }
    return response.json();
  },

  // Create a new event (requires user email)
  async createEvent(eventData, userEmail) {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Email': userEmail,
      },
      body: JSON.stringify(eventData),
    });
    if (!response.ok) {
      throw new Error('Failed to create event');
    }
    return response.json();
  },
};

export default eventService;
