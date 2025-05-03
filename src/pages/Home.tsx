import React from 'react';
import Hero from '../components/home/Hero';
import ServicesSection from '../components/home/Services';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import Partners from '../components/home/Partners';
import FAQ from '../components/home/FAQ';
import ContactSection from '../components/home/ContactSection';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <ServicesSection />
      <About />
      <Testimonials />
      <Partners />
      <FAQ />
      <ContactSection />
      <CTASection />
    </>
  );
};

export default Home;