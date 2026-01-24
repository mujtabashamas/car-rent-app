import Layout from '@/components/layout/Layout';
import BookingWidget from '@/components/booking/BookingWidget';
import { 
  Shield, 
  Clock, 
  MapPin,
  Star, 
  Car,
  Users,
  Sparkles,
  CheckCircle,
  Plane,
  Building
} from 'lucide-react';

export default function Home() {
  const airports = [
    { code: 'JNB', name: 'OR Tambo International', city: 'Johannesburg' },
    { code: 'HLA', name: 'Lanseria International', city: 'Johannesburg' },
    { code: 'PRY', name: 'Wonderboom Airport', city: 'Pretoria' },
  ];

  const features = [
    {
      icon: Clock,
      title: 'Punctual & Reliable',
      description: 'Whether it\'s an early-morning departure or a late-night arrival, your chauffeur is ready.'
    },
    {
      icon: Shield,
      title: 'Professional & Discreet',
      description: 'Executive-class service with complete privacy and discretion for corporate clients.'
    },
    {
      icon: Star,
      title: 'Impeccably Timed',
      description: 'Seamless airport transfers connecting all major Gauteng airports to destinations nationwide.'
    },
    {
      icon: Users,
      title: 'Executive Focus',
      description: 'Serving executives, corporates, and luxury travelers with premium chauffeur services.'
    }
  ];

  const fleet = [
    {
      name: 'BMW & Mercedes-Benz Sedans',
      description: 'Executive-class sedans for business travel, airport transfers, and discreet corporate mobility.',
      icon: Car
    },
    {
      name: 'Mercedes-Benz V-Class',
      description: 'Premium people mover offering space, comfort, and refinement—ideal for executives, VIP groups, and long-distance travel.',
      icon: Users,
      badge: 'Most Booked for Executives & Groups'
    }
  ];

  const services = [
    {
      title: 'Seamless Airport Transfers',
      description: 'We specialise in punctual, stress-free transfers from all major Gauteng airports to any province, including major cities, business hubs, Kruger National Park, luxury lodges, and corporate offices.',
      icon: Plane
    },
    {
      title: 'Chauffeur by the Day',
      description: 'For executives and high-net-worth travelers who require flexibility, Acme Concierge offers full-day and multi-day chauffeur bookings. Ideal for board meetings, roadshows, executive delegations, conferences, and private leisure itineraries.',
      icon: Clock
    }
  ];

  return (
    <Layout>
      {/* Hero Section with Booking Widget */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-luxury-gradient">
          <div className="absolute inset-0 bg-pattern-grid opacity-30" />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-luxury-gold/5 rounded-full blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Content */}
            <div className="text-white animate-fade-in order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm mb-4 md:mb-6">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-luxury-gold" />
                <span>Executive Airport Transfers & Luxury Chauffeur Services</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-4 md:mb-6">
                Acme Concierge
                <span className="text-gradient-gold block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2">
                  Discreet. Reliable. Impeccably timed.
                </span>
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-white/80 mb-6 md:mb-8 max-w-lg">
                Premium airport transfers and chauffeur-driven travel for executives, corporates, and luxury travelers. Based in Gauteng, we operate nationwide—connecting all major Gauteng airports to destinations across South Africa.
              </p>

              {/* Airport Quick Links */}
              <div className="mb-6">
                <p className="text-sm text-white/70 mb-3">Major Gauteng Airports:</p>
                <div className="flex flex-wrap gap-2">
                  {airports.map((airport) => (
                    <div 
                      key={airport.code}
                      className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20"
                    >
                      <span className="font-semibold">{airport.code}</span>
                      <span className="text-white/70 ml-2">{airport.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Booking Widget */}
            <div className="animate-slide-up order-1 lg:order-2">
              <BookingWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-3 md:mb-4">
              Our Services
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-2">
              Premium transportation solutions for executives and luxury travelers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-luxury-charcoal hover:text-white group transition-all duration-300"
              >
                <div className="w-16 h-16 bg-luxury-gold/10 group-hover:bg-luxury-gold rounded-2xl flex items-center justify-center mb-6 transition-colors">
                  <service.icon className="w-8 h-8 text-luxury-gold group-hover:text-luxury-charcoal transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-3 md:mb-4">
              Our Fleet
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-2">
              All vehicles are professionally chauffeured, climate-controlled, and immaculately maintained—configured for comfort, privacy, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {fleet.map((vehicle, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow relative"
              >
                {vehicle.badge && (
                  <span className="absolute top-4 right-4 bg-luxury-gold text-luxury-charcoal text-xs font-bold px-3 py-1 rounded-full">
                    {vehicle.badge}
                  </span>
                )}
                <div className="w-16 h-16 bg-luxury-gold/10 rounded-2xl flex items-center justify-center mb-6">
                  <vehicle.icon className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-luxury-charcoal">{vehicle.name}</h3>
                <p className="text-gray-600">
                  {vehicle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-3 md:mb-4">
              Why Choose Acme Concierge?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-2">
              We make executive travel simple, safe, and seamless
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:bg-luxury-charcoal hover:text-white group transition-all duration-300"
              >
                <div className="w-16 h-16 bg-luxury-gold/10 group-hover:bg-luxury-gold rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors">
                  <feature.icon className="w-8 h-8 text-luxury-gold group-hover:text-luxury-charcoal transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 group-hover:text-white/80 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-12 md:py-20 bg-luxury-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-3 md:mb-4">
              Nationwide Coverage
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto px-2">
              Connecting Gauteng airports to destinations across South Africa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Building,
                title: 'Major Cities & Business Hubs',
                description: 'Corporate offices, hotels, and business districts nationwide.'
              },
              {
                icon: MapPin,
                title: 'Tourist Destinations',
                description: 'Kruger National Park, private game reserves, and luxury lodges.'
              },
              {
                icon: Star,
                title: 'Luxury Estates',
                description: 'Private residences, estates, and exclusive destinations.'
              }
            ].map((item, index) => (
              <div key={item.title} className="relative">
                <div className="text-8xl font-display font-bold text-luxury-gold/20 absolute -top-4 -left-2">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="relative pt-12">
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-white/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
