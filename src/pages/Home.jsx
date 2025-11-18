import React from 'react';
import Header from '../components/Header';
import AnnouncementBanner from '../components/AnnouncementBanner';
import HeroSection from '../components/HeroSection';
import CTASection from '../components/CTASection';
import '../components/Home.css'; // CSS in src/components

const Home = () => {
  return (
    <div className="home">
      <Header />
      <AnnouncementBanner />
      <HeroSection />
      <CTASection />
    </div>
  );
};

export default Home;