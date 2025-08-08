import React from "react";
import "./Blog.css";

const blogPosts = [
  {
    title: "How to Host a Successful Event: 10 Pro Tips",
    date: "August 1, 2025",
    author: "Priya Sharma",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    excerpt: "Discover the essential steps and expert advice for planning, promoting, and executing a memorable event, whether it's a conference, party, or workshop.",
    content: "Hosting a successful event requires careful planning, attention to detail, and a focus on attendee experience. Start by defining your event goals, creating a detailed timeline, and assembling a reliable team. Use digital tools for invitations and ticketing, and promote your event on social media. On the day, ensure smooth check-in, engaging activities, and prompt support for any issues. Afterward, gather feedback to improve future events."
  },
  {
    title: "The Rise of Hybrid Events: What You Need to Know",
    date: "July 20, 2025",
    author: "Arjun Mehta",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    excerpt: "Hybrid events combine in-person and virtual experiences. Learn why they're popular and how to make yours a success.",
    content: "Hybrid events offer flexibility and reach, allowing attendees to join in person or online. To succeed, invest in reliable streaming technology, interactive virtual platforms, and clear communication. Engage both audiences with Q&A, polls, and networking opportunities. Measure success with analytics from both physical and digital channels."
  },
  {
    title: "Creative Event Themes to Wow Your Guests",
    date: "June 30, 2025",
    author: "Kavya Patel",
    img: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302b?auto=format&fit=crop&w=600&q=80",
    excerpt: "Looking for inspiration? Here are trending event themes that will leave a lasting impression on your guests.",
    content: "From retro 80s parties to eco-friendly green events, creative themes set the tone and boost engagement. Consider immersive decor, themed food and drinks, and interactive activities. Personalize the experience with custom invitations and photo booths."
  },
  {
    title: "Event Technology Trends in 2025",
    date: "June 10, 2025",
    author: "Rohan Singh",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    excerpt: "Stay ahead with the latest event tech: AI-powered networking, smart badges, and more.",
    content: "Event technology is evolving rapidly. In 2025, expect to see AI-driven matchmaking, contactless check-ins, and real-time analytics. Use event apps to streamline communication and gather insights. Embrace virtual reality for immersive experiences."
  },
  {
    title: "Sustainable Events: How to Go Green",
    date: "May 25, 2025",
    author: "Sneha Verma",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
    excerpt: "Eco-friendly events are in demand. Learn practical tips for reducing your event's environmental impact.",
    content: "Choose venues with green certifications, minimize single-use plastics, and offer digital materials instead of paper. Encourage public transport and provide recycling stations. Partner with local vendors for sustainable catering."
  }
];

const Blog = () => {
  return (
    <div className="blog-main">
      <h2 className="blog-title">EventHorizon Blog</h2>
      <div className="blog-list">
        {blogPosts.map((post, idx) => (
          <div className="blog-card" key={idx}>
            <img src={post.img} alt={post.title} className="blog-img" />
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p className="blog-meta">By {post.author} | {post.date}</p>
              <p className="blog-excerpt">{post.excerpt}</p>
              <details>
                <summary>Read more</summary>
                <p>{post.content}</p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
