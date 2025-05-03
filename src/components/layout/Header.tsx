import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { NavLink } from '../ui/NavLink';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true, 
      dropdownItems: [
        { name: 'Title Insurance', path: '/services/title-insurance' },
        { name: 'Settlement Services', path: '/services/settlement-services' },
      ] 
    },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-md py-2' 
          : 'bg-black/40 backdrop-blur-sm py-4'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href="/" className="block w-[200px]">
              <img 
                src="https://federatednl.com/wp-content/themes/federated/images/logo_desktop.png"
                alt="Insurance Underwriting Partners"
                className={`h-12 w-auto transition-opacity duration-300 ${
                  isScrolled ? 'opacity-100' : 'opacity-0 absolute'
                }`}
              />
              <img 
                src="https://federatednl.com/wp-content/themes/federated/images/logo_desktop.png"
                alt="Insurance Underwriting Partners"
                className={`h-12 w-auto transition-opacity duration-300 ${
                  isScrolled ? 'opacity-0 absolute' : 'opacity-100'
                } brightness-0 invert`}
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <NavLink 
                  href={item.path} 
                  className={`${isScrolled ? 'text-gray-800 hover:text-primary' : 'text-white hover:text-accent'}`}
                >
                  <span className="flex items-center">
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
                    )}
                  </span>
                </NavLink>
                
                {item.hasDropdown && (
                  <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                    <div className="py-1">
                      {item.dropdownItems?.map((dropdownItem) => (
                        <NavLink
                          key={dropdownItem.name}
                          href={dropdownItem.path}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {dropdownItem.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Button 
              variant={isScrolled ? 'primary' : 'outline'}
              className={!isScrolled ? 'border-white text-white hover:bg-white/10' : ''}
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              className={`inline-flex items-center justify-center p-2 rounded-md ${
                isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'
              } focus:outline-none`}
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="pt-2 pb-4 space-y-1 border-t border-gray-200 mt-2">
              {navItems.map((item) => (
                <React.Fragment key={item.name}>
                  <NavLink
                    href={item.path}
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md"
                  >
                    {item.name}
                  </NavLink>
                  
                  {item.hasDropdown && item.dropdownItems?.map((dropdownItem) => (
                    <NavLink
                      key={dropdownItem.name}
                      href={dropdownItem.path}
                      className="block pl-6 pr-3 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-primary rounded-md"
                    >
                      - {dropdownItem.name}
                    </NavLink>
                  ))}
                </React.Fragment>
              ))}
              <div className="px-3 py-2">
                <Button variant="primary" className="w-full">Get a Quote</Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};

export default Header;