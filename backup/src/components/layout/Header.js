import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Car, User, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-luxury-charcoal rounded-xl flex items-center justify-center group-hover:bg-luxury-gold transition-colors duration-300">
              <Car className="w-6 h-6 text-luxury-gold group-hover:text-luxury-charcoal transition-colors duration-300" />
            </div>
            <span className="text-2xl font-display font-bold text-luxury-charcoal">
              Rent<span className="text-luxury-gold">Car</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              href="/listings" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              Browse Cars
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-luxury-gold font-medium transition-colors">
                How It Works
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  For Renters
                </Link>
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  For Owners
                </Link>
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  Safety
                </Link>
              </div>
            </div>
            <Link 
              href="/list-your-car" 
              className="text-gray-700 hover:text-luxury-gold font-medium transition-colors"
            >
              List Your Car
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
              href="/list-your-car" 
              className="btn-gold"
            >
              Start Earning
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
                href="/listings" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Browse Cars
              </Link>
              <Link 
                href="/list-your-car" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                List Your Car
              </Link>
              <Link 
                href="/admin/login" 
                className="text-gray-700 hover:text-luxury-gold font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin Login
              </Link>
              <Link 
                href="/list-your-car" 
                className="btn-gold text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Start Earning
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
