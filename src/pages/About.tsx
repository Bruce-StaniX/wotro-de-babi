
import React from 'react';
import AboutHeader from '@/components/about/AboutHeader';
import AboutHero from '@/components/about/AboutHero';
import MissionCard from '@/components/about/MissionCard';
import ValuesGrid from '@/components/about/ValuesGrid';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import ContactInfo from '@/components/about/ContactInfo';

const About = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <AboutHeader />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <AboutHero />
        <MissionCard />
        <ValuesGrid />
        <WhyChooseUs />
        <ContactInfo />
      </div>
    </div>
  );
};

export default About;
