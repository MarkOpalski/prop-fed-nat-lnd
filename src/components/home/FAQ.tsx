import React, { useState } from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-5 px-4 text-left focus:outline-none"
      >
        <h3 className="text-lg font-medium text-gray-900">{question}</h3>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-primary" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5 px-4' : 'max-h-0'
        }`}
      >
        <p className="text-gray-600">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState(0);
  
  const faqs = [
    {
      question: 'What is title insurance and why do I need it?',
      answer: 'Title insurance protects homeowners and lenders from financial loss due to defects in a property title, such as outstanding liens, encumbrances, or errors in public records. It\'s essential because it safeguards your investment against potential ownership disputes that may arise after purchasing a property.'
    },
    {
      question: 'What does the settlement/closing process involve?',
      answer: 'The settlement process involves finalizing the real estate transaction, including document preparation, fund disbursement, and transferring ownership from seller to buyer. As settlement agents, we coordinate this process, ensure all legal requirements are met, and facilitate a smooth closing experience.'
    },
    {
      question: 'How long does the title search process take?',
      answer: 'A typical title search takes 1-2 weeks, but can vary depending on property location, complexity of the title history, and local recording office processing times. For urgent needs, we offer expedited services when possible.'
    },
    {
      question: 'What are the benefits of working with a certified MWBE firm?',
      answer: 'Working with a certified Minority and Women-Owned Business Enterprise (MWBE) like Federated National Land helps organizations meet their diversity goals while receiving high-quality professional services. Many government and corporate contracts require a percentage of work to be performed by MWBE firms.'
    },
    {
      question: 'Can you handle complex title issues or disputes?',
      answer: 'Yes, our team specializes in resolving complex title issues, including liens, boundary disputes, easement problems, and other title defects. We have extensive experience working with challenging properties and can develop customized solutions to address your specific situation.'
    }
  ];

  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about title insurance and our services"
          centered
        />
        
        <div className="mt-12 max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={index === openIndex}
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;