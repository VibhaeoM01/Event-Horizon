import React from 'react';
import EventCard from './EventCard';

const FeaturedEvents = () => {
  const events = [
    {
      id: 1,
      title: "Jazz Festival",
      date: "March 12, 2024",
      location: "Taj Mahal Palace, Mumbai, Maharashtra, India",
      image: "/one.jpeg",
      link: "/jazz"
    },
    {
      id: 2,
      title: "Tech Summit",
      date: "April 5, 2024",
      location: "Bombay Convention & Exhibition Centre (BCEC), Maharashtra, India",
      image: "/one.jpeg",
      link: "/tech-summit"
    },
    {
      id: 3,
      title: "Art Expo",
      date: "May 22, 2024",
      location: "Pune Biennale Foundation, Pune, Maharashtra, India",
      image: "/one.jpeg",
      link: "/art-expo"
    },
    {
      id: 4,
      title: "Food Fest",
      date: "June 15, 2024",
      location: "Phoenix Marketcity, Mumbai, Maharashtra, India",
      image: "/one.jpeg",
      link: "/food-fest"
    },
    {
      id: 5,
      title: "Film Festival",
      date: "August 8, 2024",
      location: "FTII (Film and Television Institute of India), Pune, Maharashtra, India",
      image: "/one.jpeg",
      link: "/film-festival"
    },
    {
      id: 6,
      title: "Music Concert",
      date: "September 21, 2024",
      location: "Hard Rock Cafe, Pune, Maharashtra, India",
      image: "/one.jpeg",
      link: "/music-concert"
    }
  ];

  return (
    <section className="featured-events" id="featured-events">
      <h2>Featured Events</h2>
      <p>Explore our top events happening near you. Find the perfect event to attend!</p>
      <div className="events-grid">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedEvents;
