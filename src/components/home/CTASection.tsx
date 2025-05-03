import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 bg-primary">
      <Container>
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Contact our team today to discuss your title insurance and settlement service needs. We're here to help you navigate the process with ease.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-dark">
              Get a Quote
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;