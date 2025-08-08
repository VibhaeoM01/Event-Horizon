import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedEvents from '../components/FeaturedEvents';

const Home = () => {
  return (
    <div className="main">
      <HeroSection />
      <FeaturedEvents />
    </div>
  );
};

export default Home;
