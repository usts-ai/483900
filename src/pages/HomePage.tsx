import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import Features from '../components/Features';
import PhonePreview from '../components/PhonePreview';
import EventsSection from '../components/EventsSection';
import FeedSection from '../components/FeedSection';
import RecruitmentSection from '../components/RecruitmentSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => (
  <div className="min-h-screen bg-black text-white antialiased overflow-x-hidden">
    <Header />
    <main>
      <Hero />
      <StatsBar />
      <Features />
      <PhonePreview />
      <EventsSection />
      <FeedSection />
      <RecruitmentSection />
    </main>
    <Footer />
  </div>
);

export default HomePage;
