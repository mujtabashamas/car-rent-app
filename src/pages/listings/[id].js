import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import ListingCard from '@/components/listings/ListingCard';
import {
  MapPin,
  Star,
  Fuel,
  Settings,
  Users,
  DoorOpen,
  Calendar,
  Shield,
  Clock,
  MessageCircle,
  Share2,
  Heart,
  Check,
  Send,
  Loader2,
  CheckCircle
} from 'lucide-react';

export default function ListingDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  
  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [similarListings, setSimilarListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedDays, setSelectedDays] = useState(1);
  
  // Inquiry form state
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchListing();
      fetchReviews();
      fetchSimilarListings();
    }
  }, [id]);

  const fetchListing = async () => {
    try {
      const res = await fetch(`/api/listings/${id}`);
      const data = await res.json();
      setListing(data.listing);
    } catch (error) {
      console.error('Failed to fetch listing:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/listings/${id}/reviews`);
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    }
  };

  const fetchSimilarListings = async () => {
    try {
      const res = await fetch(`/api/listings/${id}/similar`);
      const data = await res.json();
      setSimilarListings(data.listings || []);
    } catch (error) {
      console.error('Failed to fetch similar listings:', error);
    }
  };

  const calculatePrice = (days) => {
    if (!listing) return 0;
    const basePrice = listing.pricePerDay * days;
    let discount = 0;
    
    if (days >= 7) discount = listing.discounts?.weekly || 20;
    else if (days >= 6) discount = listing.discounts?.sixDays || 18;
    else if (days >= 5) discount = listing.discounts?.fiveDays || 15;
    else if (days >= 4) discount = listing.discounts?.fourDays || 12;
    else if (days >= 3) discount = listing.discounts?.threeDays || 10;
    else if (days >= 2) discount = listing.discounts?.twoDays || 5;
    
    return Math.round(basePrice * (1 - discount / 100));
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    
    if (!inquiryForm.name || !inquiryForm.email) {
      setError('Please enter your name and email');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: id,
          ...inquiryForm
        })
      });

      if (!res.ok) {
        throw new Error('Failed to submit inquiry');
      }

      setSubmitted(true);
    } catch (err) {
      setError('Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-4 gap-3 mb-6">
              <div className="md:col-span-3 h-64 bg-gray-200 rounded-2xl" />
              <div className="hidden md:flex flex-col gap-3">
                <div className="flex-1 bg-gray-200 rounded-xl" />
                <div className="flex-1 bg-gray-200 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!listing) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Listing Not Found</h1>
          <p className="text-gray-600 mb-8">The listing you're looking for doesn't exist or has been removed.</p>
          <Link href="/listings" className="btn-primary">
            Browse All Cars
          </Link>
        </div>
      </Layout>
    );
  }

  const images = listing.images?.length > 0 
    ? listing.images 
    : [{ url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200' }];

  const additionalImages = images.slice(1, 5);

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-luxury-gold transition-colors">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/listings" className="text-gray-600 hover:text-luxury-gold transition-colors">Cars</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{listing.make} {listing.model}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        {/* Compact Image Gallery Layout */}
        <div className="grid md:grid-cols-4 gap-2 md:gap-3 mb-4 md:mb-6">
          {/* Main Image */}
          <div className="md:col-span-3 relative rounded-xl md:rounded-2xl overflow-hidden border border-gray-200">
            <div className="aspect-[4/3] md:aspect-[2/1]">
              <img
                src={images[selectedImageIndex]?.url}
                alt={`${listing.make} ${listing.model}`}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Badges */}
            <div className="absolute top-2 left-2 md:top-3 md:left-3 flex gap-2">
              {listing.featured && (
                <span className="bg-luxury-gold text-luxury-charcoal text-xs font-semibold px-2 py-1 md:px-3 md:py-1.5 rounded-full">
                  Featured
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="absolute top-2 right-2 md:top-3 md:right-3 flex gap-2">
              <button className="w-8 h-8 md:w-9 md:h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors text-gray-700">
                <Share2 className="w-3 h-3 md:w-4 md:h-4" />
              </button>
              <button className="w-8 h-8 md:w-9 md:h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors text-gray-700">
                <Heart className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>
          </div>

          {/* Side Thumbnails - Stacked vertically */}
          <div className="hidden md:flex flex-col gap-3">
            {additionalImages.length > 0 ? (
              additionalImages.slice(0, 2).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index + 1)}
                  className={`relative flex-1 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImageIndex === index + 1 ? 'ring-2 ring-luxury-gold border-luxury-gold' : 'border-gray-200'
                  }`}
                >
                  <img 
                    src={image.url} 
                    alt="" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {index === 1 && images.length > 3 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">+{images.length - 3} more</span>
                    </div>
                  )}
                </button>
              ))
            ) : (
              <div className="flex-1 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm border border-gray-200">
                No additional images
              </div>
            )}
          </div>
        </div>

        {/* All Thumbnails Row */}
        {images.length > 1 && (
          <div className="flex gap-2 mb-4 md:mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`flex-shrink-0 w-14 h-10 md:w-16 md:h-11 rounded-md overflow-hidden border-2 transition-all ${
                  index === selectedImageIndex 
                    ? 'border-luxury-gold' 
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={image.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title & Location */}
            <div className="mb-6 md:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-luxury-charcoal mb-2">
                {listing.year} {listing.make} {listing.model}
                {listing.variant && <span className="text-gray-500"> {listing.variant}</span>}
              </h1>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm md:text-base text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{listing.address?.suburb || listing.address?.city || 'New York'}, {listing.address?.state || 'NY'}</span>
                </div>
                {listing.rating?.count > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
                    <span className="font-semibold">{listing.rating.average}</span>
                    <span className="text-gray-500">({listing.rating.count} reviews)</span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 p-4 md:p-6 bg-gray-50 rounded-xl md:rounded-2xl mb-6 md:mb-8 border border-gray-200">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                  <Settings className="w-4 h-4 md:w-5 md:h-5 text-luxury-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-600">Transmission</p>
                  <p className="font-medium text-sm md:text-base text-gray-900 truncate">{listing.transmission}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                  <Fuel className="w-4 h-4 md:w-5 md:h-5 text-luxury-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-600">Fuel</p>
                  <p className="font-medium text-sm md:text-base text-gray-900 truncate">{listing.fuelType}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                  <Users className="w-4 h-4 md:w-5 md:h-5 text-luxury-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-600">Seats</p>
                  <p className="font-medium text-sm md:text-base text-gray-900">{listing.seats}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                  <DoorOpen className="w-4 h-4 md:w-5 md:h-5 text-luxury-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-600">Doors</p>
                  <p className="font-medium text-sm md:text-base text-gray-900">{listing.doors}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 text-luxury-charcoal">About this vehicle</h2>
              <p className="text-gray-700 leading-relaxed">
                {listing.description || `Experience the thrill of driving this stunning ${listing.year} ${listing.make} ${listing.model}. Perfect for special occasions, road trips, or whenever you want to make a statement.`}
              </p>
            </div>

            {/* Features */}
            {listing.features?.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-luxury-charcoal">Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {listing.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-5 h-5 text-luxury-gold" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Owner Info */}
            <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-luxury-charcoal">Meet the Owner</h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-luxury-charcoal rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-luxury-gold">
                    {listing.owner?.name?.charAt(0) || 'O'}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{listing.owner?.name || 'Vehicle Owner'}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-1">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{listing.owner?.responseTime || 'Within an hour'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{listing.owner?.responseRate || 95}% response rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-luxury-charcoal">
                  Reviews 
                  {listing.rating?.count > 0 && (
                    <span className="text-gray-500 font-normal ml-2">({listing.rating.count})</span>
                  )}
                </h2>
                {listing.rating?.count > 0 && (
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 text-luxury-gold fill-luxury-gold" />
                    <span className="text-2xl font-bold text-luxury-charcoal">{listing.rating.average}</span>
                  </div>
                )}
              </div>

              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review._id} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-luxury-charcoal rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="font-semibold text-luxury-gold">
                            {review.reviewerName?.charAt(0) || 'U'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">{review.reviewerName}</h4>
                              <p className="text-sm text-gray-600">
                                {new Date(review.createdAt).toLocaleDateString('en-US', { 
                                  month: 'long', 
                                  year: 'numeric' 
                                })}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${i < review.rating ? 'text-luxury-gold fill-luxury-gold' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                          {review.title && (
                            <h5 className="font-medium mb-1 text-gray-900">{review.title}</h5>
                          )}
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">
                  No reviews yet. Be the first to review this vehicle!
                </p>
              )}
            </div>
          </div>

          {/* Sidebar - Inquiry Form */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 lg:sticky lg:top-28 border border-gray-200">
              {/* Price */}
              <div className="mb-4 md:mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl md:text-3xl font-bold text-luxury-charcoal">${listing.pricePerDay}</span>
                  <span className="text-sm md:text-base text-gray-600">/ day</span>
                </div>
                {listing.discounts?.weekly > 0 && (
                  <p className="text-xs md:text-sm text-luxury-gold mt-1 font-medium">
                    Save up to {listing.discounts.weekly}% on weekly rentals
                  </p>
                )}
              </div>

              {/* Pricing Table */}
              <div className="mb-4 md:mb-6">
                <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3 text-luxury-charcoal">Rental Pricing</h3>
                <div className="space-y-1.5 md:space-y-2">
                  {[1, 2, 3, 4, 5, 6, 7].map((days) => {
                    const discount = days === 1 ? 0 :
                      days === 2 ? listing.discounts?.twoDays || 5 :
                      days === 3 ? listing.discounts?.threeDays || 10 :
                      days === 4 ? listing.discounts?.fourDays || 12 :
                      days === 5 ? listing.discounts?.fiveDays || 15 :
                      days === 6 ? listing.discounts?.sixDays || 18 :
                      listing.discounts?.weekly || 20;
                    
                    return (
                      <div 
                        key={days}
                        className={`flex items-center justify-between p-2 md:p-3 rounded-lg cursor-pointer transition-colors text-sm md:text-base ${
                          selectedDays === days ? 'bg-luxury-gold/10 border border-luxury-gold' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                        }`}
                        onClick={() => setSelectedDays(days)}
                      >
                        <span className="font-medium text-gray-900">{days} {days === 1 ? 'day' : 'days'}</span>
                        <div className="text-right">
                          <span className="font-semibold text-luxury-charcoal">${calculatePrice(days)}</span>
                          {discount > 0 && (
                            <span className="text-xs text-luxury-gold ml-1 md:ml-2 font-medium">-{discount}%</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Security Deposit */}
              <div className="flex items-center justify-between py-2 md:py-3 border-t border-gray-200 mb-4 md:mb-6 text-sm md:text-base">
                <span className="text-gray-600">Security Deposit</span>
                <span className="font-semibold text-gray-900">${listing.securityDeposit || 500}</span>
              </div>

              {/* Inquiry Form */}
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">Inquiry Submitted!</h3>
                  <p className="text-gray-600 text-sm">
                    Thank you for your interest. The owner will contact you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <h3 className="font-semibold text-luxury-charcoal">Inquire Now</h3>
                  
                  {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                  )}
                  
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, email: e.target.value }))}
                    className="form-input"
                    required
                  />
                  
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="form-input"
                  />
                  
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      placeholder="Start Date"
                      value={inquiryForm.startDate}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, startDate: e.target.value }))}
                      className="form-input text-sm"
                    />
                    <input
                      type="date"
                      placeholder="End Date"
                      value={inquiryForm.endDate}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, endDate: e.target.value }))}
                      className="form-input text-sm"
                    />
                  </div>
                  
                  <textarea
                    placeholder="Message (optional)"
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, message: e.target.value }))}
                    rows={3}
                    className="form-input resize-none"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Inquire Now
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span>Comprehensive insurance included</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <span>Free cancellation up to 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Listings */}
        {similarListings.length > 0 && (
          <section className="mt-8 md:mt-16">
            <h2 className="text-xl md:text-2xl font-display font-bold mb-4 md:mb-8 text-luxury-charcoal">Similar Vehicles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {similarListings.map((item) => (
                <ListingCard key={item._id} listing={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
