import Link from 'next/link';
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-charcoal text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-luxury-gold rounded-xl flex items-center justify-center">
                <Car className="w-6 h-6 text-luxury-charcoal" />
              </div>
              <span className="text-2xl font-display font-bold">
                Rent<span className="text-luxury-gold">Car</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6">
              Experience the thrill of driving premium vehicles. Connect with trusted car owners and unlock extraordinary journeys.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-charcoal transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-charcoal transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-charcoal transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-charcoal transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/listings" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link href="/list-your-car" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  List Your Car
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Safety & Trust
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Insurance
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Test Branch XYZ
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                <a href="tel:+12125551234" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  +1 (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                <a href="mailto:user@example.com" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  user@example.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 RentCar. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-gray-400 text-sm hover:text-luxury-gold transition-colors">
                Terms
              </Link>
              <Link href="#" className="text-gray-400 text-sm hover:text-luxury-gold transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-gray-400 text-sm hover:text-luxury-gold transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
