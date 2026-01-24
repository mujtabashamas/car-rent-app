import { useState, useEffect } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import SearchBar from '@/components/search/SearchBar';
import ListingCard from '@/components/listings/ListingCard';
import { 
  Shield, 
  Clock, 
  CreditCard, 
  Star, 
  ArrowRight, 
  Car,
  Users,
  Sparkles,
  CheckCircle
} from 'lucide-react';

export default function Home() {
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedListings();
  }, []);

  const fetchFeaturedListings = async () => {
    try {
      const res = await fetch('/api/listings?featured=true&limit=6');
      const data = await res.json();
      setFeaturedListings(data.listings || []);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const carMakes = [
    { name: 'Ferrari', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400' },
    { name: 'Lamborghini', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400' },
    { name: 'Porsche', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400' },
    { name: 'McLaren', image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400' },
    { name: 'Bentley', image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=400' },
    { name: 'Mercedes', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Fully Insured',
      description: 'Comprehensive insurance coverage on every rental for peace of mind.'
    },
    {
      icon: Clock,
      title: 'Flexible Booking',
      description: 'Book instantly or request approval. Free cancellation up to 24 hours.'
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Safe and secure payment processing with multiple payment options.'
    },
    {
      icon: Star,
      title: 'Verified Owners',
      description: 'All car owners are verified with identity and vehicle documentation.'
    }
  ];

  const stats = [
    { value: '500+', label: 'Luxury Cars' },
    { value: '10K+', label: 'Happy Renters' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support' }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-luxury-gradient">
          <div className="absolute inset-0 bg-pattern-grid opacity-30" />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-luxury-gold/5 rounded-full blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
                <Sparkles className="w-4 h-4 text-luxury-gold" />
                <span>Premium Car Sharing Platform</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
                Drive Your Dream 
                <span className="text-gradient-gold block">Luxury Car</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-lg">
                Experience the thrill of driving premium vehicles. Rent from trusted owners or share your luxury car and earn.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-luxury-gold">{stat.value}</p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Search Card */}
            <div className="animate-slide-up">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <h2 className="text-white text-2xl font-display font-bold mb-6">
                  Find Your Perfect Ride
                </h2>
                <SearchBar variant="hero" />
                
                <div className="mt-6 flex items-center justify-between text-white/70 text-sm">
                  <span>Popular:</span>
                  <div className="flex gap-2">
                    {['New York', 'Los Angeles', 'Miami'].map((city) => (
                      <Link 
                        key={city}
                        href={`/listings?city=${city}`}
                        className="px-3 py-1 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                      >
                        {city}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Browse by Brand */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-4">
              Browse by Brand
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our collection of the world's most prestigious automotive brands
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {carMakes.map((brand, index) => (
              <Link 
                key={brand.name}
                href={`/listings?make=${brand.name}`}
                className="group relative h-40 rounded-2xl overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img 
                  src={brand.image}
                  alt={brand.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg">{brand.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-4">
                Featured Vehicles
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Hand-picked luxury cars available for your next adventure
              </p>
            </div>
            <Link 
              href="/listings" 
              className="inline-flex items-center gap-2 text-luxury-gold font-semibold hover:gap-3 transition-all mt-4 md:mt-0"
            >
              View All Cars
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden">
                  <div className="h-56 animate-shimmer" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-gray-200 rounded animate-shimmer w-1/2" />
                    <div className="h-6 bg-gray-200 rounded animate-shimmer w-3/4" />
                    <div className="h-4 bg-gray-200 rounded animate-shimmer w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredListings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredListings.map((listing) => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No featured listings yet</h3>
              <p className="text-gray-500 mb-6">Be the first to list your luxury car!</p>
              <Link href="/list-your-car" className="btn-gold">
                List Your Car
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-4">
              Why Choose RentCar?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We make luxury car rental simple, safe, and accessible for everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* How It Works */}
      <section className="py-20 bg-luxury-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              How It Works
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Rent a luxury car in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Search & Select',
                description: 'Browse our collection of verified luxury vehicles and find your perfect match.'
              },
              {
                step: '02',
                title: 'Submit Inquiry',
                description: 'Send an inquiry to the owner and wait for confirmation.'
              },
              {
                step: '03',
                title: 'Drive & Enjoy',
                description: 'Pick up your vehicle and enjoy the luxury driving experience.'
              }
            ].map((item, index) => (
              <div key={item.step} className="relative">
                <div className="text-8xl font-display font-bold text-luxury-gold/20 absolute -top-4 -left-2">
                  {item.step}
                </div>
                <div className="relative pt-12">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-white/70">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-20 right-0 w-1/2 h-px bg-gradient-to-r from-luxury-gold/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-luxury-gold to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-6">
                Own a Luxury Car?<br />Start Earning Today
              </h2>
              <p className="text-luxury-charcoal/80 text-lg mb-8">
                List your premium vehicle on RentCar and earn money when you're not using it. 
                Our platform handles everything from insurance to payments.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Earn up to $2,000/week with your vehicle',
                  'Comprehensive insurance coverage included',
                  'You control availability and pricing',
                  'Verified renters only'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-luxury-charcoal">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/list-your-car" className="btn-primary inline-flex items-center gap-2">
                List Your Car
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800"
                  alt="Luxury car owner"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-luxury-charcoal rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <div>
                    <p className="font-bold text-luxury-charcoal">500+</p>
                    <p className="text-sm text-gray-500">Active Owners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
