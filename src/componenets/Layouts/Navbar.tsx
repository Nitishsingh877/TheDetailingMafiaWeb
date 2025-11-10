import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full z-40 fixed top-0 left-0 bg-background/80 backdrop-blur-md border-b" role="banner">
      <nav className="container relative mx-auto min-h-20 flex gap-4 flex-row lg:grid lg:grid-cols-3 items-center" aria-label="Main navigation">
        <div className="justify-start items-center gap-4 lg:flex hidden flex-row">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1">
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1">
            About Us
          </Link>
        </div>
        
        <div className="flex lg:justify-center">
          <Link to="/" className="font-semibold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent focus:outline-none focus:ring-2 focus:ring-primary rounded" aria-label="Detailing Mafia Home">
            Detailing Mafia
          </Link>
        </div>

        <div className="flex justify-end w-full gap-4">
          <Link to="/login">
            <Button variant="outline">Sign in</Button>
          </Link>
          <Link to="/signup">
            <Button>Get started</Button>
          </Link>
        </div>

        <div className="flex w-12 shrink lg:hidden items-end justify-end">
          <button 
            className="p-2 focus:outline-none focus:ring-2 focus:ring-primary rounded" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
          {isMenuOpen && (
            <div 
              id="mobile-menu"
              className="absolute top-20 border-t flex flex-col w-full right-0 bg-background/95 backdrop-blur-md shadow-lg py-4 container gap-4"
              role="menu"
            >
              <Link to="/" className="text-lg hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1" onClick={() => setIsMenuOpen(false)} role="menuitem">
                Home
              </Link>
              <Link to="/about" className="text-lg hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1" onClick={() => setIsMenuOpen(false)} role="menuitem">
                About Us
              </Link>
              <Link to="/signup" className="text-lg hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1" onClick={() => setIsMenuOpen(false)} role="menuitem">
                Sign Up
              </Link>
              <Link to="/login" className="text-lg hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1" onClick={() => setIsMenuOpen(false)} role="menuitem">
                Login
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;