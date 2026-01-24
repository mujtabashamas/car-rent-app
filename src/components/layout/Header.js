import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Car, User } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-luxury-charcoal rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-luxury-gold transition-colors duration-300">
              <Car className="w-5 h-5 md:w-6 md:h-6 text-luxury-gold group-hover:text-luxury-charcoal transition-colors duration-300" />
            </div>
            <span className="text-xl md:text-2xl font-display font-bold text-luxury-charcoal">
              Acme <span className="text-luxury-gold">Concierge</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              Book Transfer
            </Link>
            <Link 
              href="/how-it-works" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              Our Services
            </Link>
            <Link 
              href="/fleet" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              Our Fleet
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link 
              href="/admin/login" 
              className="flex items-center gap-2 text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              <User className="w-5 h-5" />
              Admin
            </Link>
            <Link 
              href="/" 
              className="btn-gold"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Transfer
              </Link>
              <Link 
                href="/how-it-works" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Services
              </Link>
              <Link 
                href="/fleet" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Fleet
              </Link>
              <Link 
                href="/admin/login" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin Login
              </Link>
              <Link 
                href="/" 
                className="btn-gold text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Now
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
