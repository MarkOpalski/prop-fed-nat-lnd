import React, { useState } from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Walter Roberts',
      role: '',
      company: 'HOPE Community',
      content: 'They understand a project\'s goals and work with us as a client to make sure we reach them. They are a trusted part of the team and we feel very comfortable knowing they are part of the project.',
      rating: 5
    },
    {
      id: 2,
      name: 'Noel Henderson-James',
      role: '',
      company: 'Raymond James',
      content: 'Federated is extremely knowledgeable about LIHTC projects and I\'m always happy to know they are at the table. They are a very professional shop and I have confidence that no matter what issues arise, they will work to understand the problem and how to solve it.',
      rating: 5
    },
    {
      id: 3,
      name: 'Pierre Downing',
      role: '',
      company: 'Notias',
      content: 'With the mandates for MWBE participation, having Federated National Land on the team not only assists with satisfying the prerequisite, but it\'s also great having a familiar group on the team.',
      rating: 5
    },
    {
      id: 4,
      name: 'Jeff Fox',
      role: '',
      company: 'Foxy Management',
      content: 'Federated Title is our go-to title company for the very simple reason that they are the best at what they do. Working with Mike Benzi and his team is not only a pleasure, but it gives us the confidence that all our issues are being addressed by smart people who are responsive, prompt, professional, and intelligent.',
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-20 bg-primary-light bg-opacity-5">
      <Container>
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Hear from the clients who trust Federated National Land for their title and settlement needs"
          centered
        />
        
        <div className="mt-12 relative">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < testimonials[currentIndex].rating ? 'text-accent fill-accent' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-gray-600 italic mb-6 text-lg">"{testimonials[currentIndex].content}"</p>
              
              <div>
                <p className="text-lg font-semibold text-gray-900">{testimonials[currentIndex].name}</p>
                <p className="text-gray-600">{testimonials[currentIndex].company}</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-8 space-x-4">
            <button 
              onClick={prevTestimonial} 
              className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button 
              onClick={nextTestimonial} 
              className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;