import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    'Certified MWBE firm in New York and New Jersey',
    'Decades of combined industry experience',
    'Personalized service and attention to detail',
    'Expert solutions for complex title issues',
    'Dedicated team of title professionals',
    'Commitment to customer satisfaction'
  ];

  return (
    <section className="py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              title="About Federated National Land"
              subtitle="Your trusted partner in title insurance and settlement services"
            />
            
            <p className="text-gray-600 mb-6">
              At Federated National Land, we combine deep industry expertise with personalized service to provide superior title insurance and settlement solutions. Our certified MWBE status reflects our commitment to diversity and excellence in everything we do.
            </p>
            
            <p className="text-gray-600 mb-8">
              Whether you're a developer, lender, nonprofit organization, or individual homebuyer, our team delivers tailored solutions that address your specific needs with precision and care.
            </p>
            
            <ul className="space-y-3 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5 mr-3" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button>Learn More About Us</Button>
          </div>
          
          <div className="relative">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://federatednl.com/wp-content/uploads/2021/02/home-page-group-rev-feb-2021-smaller.jpg"
                alt="Federated National Land team members"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg border-2 border-accent w-32 h-32 flex items-center justify-center">
              <div className="text-center">
                <span className="block text-3xl font-bold text-primary">20+</span>
                <span className="text-sm text-gray-600">Years of Experience</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;