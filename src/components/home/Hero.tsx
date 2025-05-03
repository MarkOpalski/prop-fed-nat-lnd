import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-primary to-secondary pt-32 pb-20 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img
          src="https://images.pexels.com/photos/2190283/pexels-photo-2190283.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Aerial view of Manhattan and Brooklyn bridges at sunset"
          className="w-full h-full object-cover"
        />
      </div>
      
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Expert Title Insurance & Settlement Services
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-2xl">
            A certified MWBE firm providing unmatched expertise and superior customer service for all your title and settlement needs in New York and New Jersey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-[#b68400] hover:bg-[#b68400]/90 text-white">
              Get a Quote
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Hero;