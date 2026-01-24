import Layout from '@/components/layout/Layout';
import { MapPin, CreditCard, Car, CheckCircle, Shield, Clock, Phone } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorks() {
  const steps = [
    {
      icon: Car,
      step: '01',
      title: 'Select Your Service',
      description: 'Choose from Airport Transfer, Chauffeur by the Day, or Self-Drive V-Class. Enter your pickup location, destination, date, and time to get instant pricing.'
    },
    {
      icon: MapPin,
      step: '02',
      title: 'Enter Details & Confirm',
      description: 'Provide your contact information and review your booking details. Our system calculates the exact price based on distance and service type.'
    },
    {
      icon: CreditCard,
      step: '03',
      title: 'Complete Payment',
      description: 'Pay securely via EFT to our Example Bank account. Once payment is confirmed, you\'ll receive your booking confirmation with driver details.'
    },
    {
      icon: CheckCircle,
      step: '04',
      title: 'Enjoy Your Ride',
      description: 'Your professional chauffeur will arrive on time at your pickup location. Relax and enjoy a premium, stress-free journey to your destination.'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Professional & Discreet',
      description: 'Executive-class service with complete privacy and discretion for corporate clients.'
    },
    {
      icon: Clock,
      title: 'Punctual & Reliable',
      description: 'Whether it\'s an early-morning departure or late-night arrival, your chauffeur is ready.'
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Safe and secure EFT payment processing. We only assist once payment is received.'
    },
    {
      icon: CheckCircle,
      title: 'Nationwide Coverage',
      description: 'Connecting all major Gauteng airports to destinations across South Africa.'
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 bg-luxury-gradient">
        <div className="absolute inset-0 bg-pattern-grid opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 text-white">
            How It Works
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            Booking premium airport transfers and chauffeur services is simple with Acme Concierge.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-12 md:py-20 bg-luxury-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-luxury-gold/20 absolute -top-2 sm:-top-4 -left-2 -z-10">
                  {item.step}
                </div>
                <div className="relative pt-6 sm:pt-8 md:pt-12">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-luxury-gold/10 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-luxury-gold" />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 md:mb-4 text-white text-center md:text-left">{item.title}</h3>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed text-center md:text-left">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-16 md:top-20 right-0 w-1/2 h-px bg-gradient-to-r from-luxury-gold/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-3 md:mb-4">
              Why Choose Us?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              We make executive travel simple, safe, and seamless
            </p>
          </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {features.map((feature) => (
              <div 
                key={feature.title}
                className="bg-gray-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:bg-luxury-charcoal hover:text-white group transition-all duration-300"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-luxury-gold/10 group-hover:bg-luxury-gold rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 transition-colors">
                  <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-luxury-gold group-hover:text-luxury-charcoal transition-colors" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 group-hover:text-white/80 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-luxury-gold to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-4 md:mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-luxury-charcoal/80 mb-6 md:mb-8 max-w-2xl mx-auto">
            Experience premium chauffeur service with Acme Concierge. Professional, punctual, and discreet.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link 
              href="/" 
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base"
            >
              Book Transfer
            </Link>
            <a 
              href="tel:+27123456789" 
              className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
