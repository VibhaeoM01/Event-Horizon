import React from "react";
import "./Gallery.css";

const galleryEvents = [
  {
    img: "https://cdn.pixabay.com/photo/2016/11/23/15/48/audience-1853662_1280.jpg",
    title: "Music Fest",
    date: "June 15, 2024",
    desc: "Join us for an unforgettable night of live performances and great music."
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpu9SvbCMzt3WyKQGWvMT7uzHBMUsUGrXo0A&s",
    title: "Art Expo",
    date: "July 22, 2024",
    desc: "Explore stunning art pieces from renowned artists around the world."
  },
  {
    img: "/one.jpeg",
    title: "Tech Conference",
    date: "September 5, 2024",
    desc: "Join industry leaders to discuss the latest trends in technology."
  },
  {
    img: "/one.jpeg",
    title: "Book Fair",
    date: "October 18, 2024",
    desc: "Discover new books and meet your favorite authors at the fair."
  },
  {
    img: "/one.jpeg",
    title: "Film Festival",
    date: "November 12, 2024",
    desc: "Watch award-winning films and meet filmmakers from around the globe."
  },
  {
    img: "/one.jpeg",
    title: "Craft Workshop",
    date: "December 1, 2024",
    desc: "Participate in hands-on craft workshops and unleash your creativity."
  },
  {
    img: "/one.jpeg",
    title: "Yoga Retreat",
    date: "January 15, 2025",
    desc: "Relax and rejuvenate at our serene yoga retreat in the mountains."
  },
  {
    img: "/one.jpeg",
    title: "Food Carnival",
    date: "August 10, 2024",
    desc: "Experience a diverse range of culinary delights and food trucks."
  }
];

const Gallery = () => {
  return (
    <div className="gallery-main">
      <h2 className="gallery-title">Event Gallery</h2>
      <div className="gallery-grid">
        {galleryEvents.map((event, idx) => (
          <div className="gallery-event" key={idx}>
            <img src={event.img} alt={event.title} className="gallery-img" />
            <h3>{event.title}</h3>
            <p>Date: {event.date}</p>
            <p>{event.desc}</p>
          </div>
        ))}
      </div>
      <section className="contact">
        <h2>Get in Touch for More Events!</h2>
        <button className="contact-btn">Get In Touch</button>
      </section>
    </div>
  );
};

export default Gallery;
