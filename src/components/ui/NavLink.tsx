import React from 'react';

interface NavLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export const NavLink: React.FC<NavLinkProps> = ({ href, className = '', children }) => {
  const isActive = window.location.pathname === href;
  
  return (
    <a 
      href={href} 
      className={`${className} ${isActive ? 'font-medium text-primary' : ''}`}
    >
      {children}
    </a>
  );
};