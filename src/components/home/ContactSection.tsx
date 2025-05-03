import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <SectionTitle
          title="Contact Us"
          subtitle="Get in touch with our team for all your title insurance and settlement needs"
          centered
        />
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900">Send Us a Message</h3>
            
            <form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                ></textarea>
              </div>
              
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
          
          <div>
            <div className="bg-primary text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block mb-1">Our Office</strong>
                    <p>123 Business Ave, Suite 200<br />New York, NY 10001</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block mb-1">Phone</strong>
                    <p>(212) 555-1234</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block mb-1">Email</strong>
                    <p>info@federatednl.com</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Clock className="h-6 w-6 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block mb-1">Business Hours</strong>
                    <p>Monday - Friday: 9:00 AM - 5:00 PM<br />Saturday & Sunday: Closed</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md h-64">
              {/* This would be a Google Maps embed in production */}
              <div className="bg-gray-200 h-full w-full flex items-center justify-center">
                <p className="text-gray-600">Google Maps would be embedded here</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;