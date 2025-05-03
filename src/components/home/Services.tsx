import React from 'react';
import Container from '../ui/Container';
import { Building2, Home, FileText } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: 'Commercial Title Insurance',
      description: 'Comprehensive title insurance solutions for commercial properties, protecting your business investments.',
      icon: <Building2 className="h-6 w-6" />,
    },
    {
      title: 'Residential Title Insurance',
      description: 'Complete title protection for homeowners, ensuring peace of mind for your residential property purchase.',
      icon: <Home className="h-6 w-6" />,
    },
    {
      title: 'Settlement/Escrow Services',
      description: 'Professional settlement and escrow services to facilitate smooth real estate transactions.',
      icon: <FileText className="h-6 w-6" />,
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <SectionTitle
          title="Our Title Services"
          subtitle="Expert title insurance and settlement solutions for your real estate transactions"
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;