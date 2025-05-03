import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';

const Partners: React.FC = () => {
  const partners = [
    { name: 'Old Republic Title', logo: 'https://placehold.co/240x120/f8f9fa/1f2937?text=Old+Republic+Title&font=montserrat' },
    { name: 'Fidelity National Title Insurance Services', logo: 'https://placehold.co/240x120/f8f9fa/1f2937?text=Fidelity+National&font=montserrat' },
    { name: 'Stewart Title', logo: 'https://placehold.co/240x120/f8f9fa/1f2937?text=Stewart+Title&font=montserrat' },
  ];

  return (
    <section className="py-16 bg-white">
      <Container>
        <SectionTitle
          title="Insurance Underwriting Partners"
          subtitle="We work with leading organizations across New York and New Jersey"
          centered
        />
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {partners.map((partner, index) => (
            <div key={index} className="flex justify-center w-full">
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-full max-w-[240px] h-[120px] object-contain filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Partners;