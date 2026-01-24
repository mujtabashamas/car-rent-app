import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layout/Layout';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Car, 
  CheckCircle,
  ArrowLeft,
  Copy,
  AlertCircle,
  User,
  Mail,
  Phone,
  Loader2
} from 'lucide-react';

export default function QuotePage() {
  const router = useRouter();
  const [bookingData, setBookingData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [upsellApplied, setUpsellApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    // Get booking data from sessionStorage
    const stored = sessionStorage.getItem('bookingData');
    if (stored) {
      setBookingData(JSON.parse(stored));
    } else {
      // Redirect to home if no booking data
      router.push('/');
    }
  }, [router]);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setCopiedField(field);
      setTimeout(() => {
        setCopied(false);
        setCopiedField('');
      }, 2000);
    }).catch(() => {
      alert('Failed to copy to clipboard');
    });
  };

  const getServiceTypeLabel = (type) => {
    switch (type) {
      case 'transfer':
        return 'Airport & Point-to-Point Transfer';
      case 'chauffeur_day':
        return 'Chauffeur by the Day';
      case 'self_drive':
        return 'Self-Drive V-Class';
      default:
        return type;
    }
  };

  const getVehicleLabel = (type) => {
    switch (type) {
      case 'sedan':
        return 'Executive Sedan (BMW & Mercedes-Benz)';
      case 'v_class':
        return 'Mercedes-Benz V-Class';
      default:
        return type;
    }
  };

  const calculateUpsellPrice = (upsellType) => {
    if (!bookingData) return 0;
    
    if (upsellType === 'v_class' && bookingData.vehicleType === 'sedan' && bookingData.serviceType === 'transfer') {
      // Upgrade to V-Class - calculate difference
      const currentPrice = bookingData.totalPrice;
      // V-Class typically costs more - estimate 20% more
      return Math.round(currentPrice * 1.2);
    }
    
    if (upsellType === 'day' && bookingData.serviceType === 'transfer') {
      // Convert transfer to day booking
      const V_CLASS_DAILY_RATES = { 1: 9500, 2: 8500, 3: 7500 };
      return V_CLASS_DAILY_RATES[1]; // 1 day rate
    }
    
    return 0;
  };

  const handleUpsell = (upsellType) => {
    if (!bookingData) return;
    
    const newBookingData = { ...bookingData };
    
    if (upsellType === 'v_class' && bookingData.vehicleType === 'sedan') {
      newBookingData.vehicleType = 'v_class';
      newBookingData.totalPrice = calculateUpsellPrice('v_class');
      setUpsellApplied(true);
    } else if (upsellType === 'day' && bookingData.serviceType === 'transfer') {
      newBookingData.serviceType = 'chauffeur_day';
      newBookingData.vehicleType = 'v_class';
      newBookingData.duration = 1;
      newBookingData.totalPrice = calculateUpsellPrice('day');
      setUpsellApplied(true);
    }
    
    setBookingData(newBookingData);
    sessionStorage.setItem('bookingData', JSON.stringify(newBookingData));
  };

  const validateForm = () => {
    const errors = {};
    
    if (!customerInfo.name || customerInfo.name.trim().length < 2) {
      errors.name = 'Please enter your full name (minimum 2 characters)';
    }
    
    if (!customerInfo.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!customerInfo.phone || customerInfo.phone.trim().length < 10) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitBooking = async () => {
    setSubmitError('');
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      const bookingPayload = {
        ...bookingData,
        customerName: customerInfo.name.trim(),
        customerEmail: customerInfo.email.trim().toLowerCase(),
        customerPhone: customerInfo.phone.trim(),
        basePrice: bookingData.totalPrice,
        extraMileage: bookingData.distance > (bookingData.duration || 1) * 200 
          ? bookingData.distance - ((bookingData.duration || 1) * 200)
          : 0,
        extraMileageCost: bookingData.distance > (bookingData.duration || 1) * 200
          ? (bookingData.distance - ((bookingData.duration || 1) * 200)) * 28
          : 0,
        securityDeposit: bookingData.serviceType === 'self_drive' ? 25000 : 0
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingPayload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || 'Failed to create booking. Please try again.');
      }

      const result = await response.json();
      
      // Update booking data with booking ID
      const updatedBookingData = {
        ...bookingData,
        bookingId: result.booking._id,
        paymentReference: result.booking.paymentReference
      };
      sessionStorage.setItem('bookingData', JSON.stringify(updatedBookingData));
      setBookingData(updatedBookingData);
      
      // Scroll to top to show success
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Booking submission error:', error);
      setSubmitError(error.message || 'Failed to submit booking. Please try again.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  if (!bookingData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 mb-4">Loading booking details...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const paymentDetails = {
    method: 'EFT',
    bank: 'Example Bank',
    accountName: 'Acme Concierge',
    accountType: 'Cheque Account',
    accountNumber: '00000000000'
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-luxury-gold mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Booking</span>
          </button>

          {/* Quote Header */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold text-luxury-charcoal mb-2">
                  Booking Quote
                </h1>
                <p className="text-gray-600">Acme Concierge</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Quote Date</div>
                <div className="font-semibold text-luxury-charcoal">
                  {new Date().toLocaleDateString('en-ZA')}
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Service Type</div>
                  <div className="font-semibold text-luxury-charcoal">
                    {getServiceTypeLabel(bookingData.serviceType)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Vehicle</div>
                  <div className="font-semibold text-luxury-charcoal">
                    {getVehicleLabel(bookingData.vehicleType)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Pickup Location</div>
                    <div className="font-medium text-luxury-charcoal">{bookingData.pickupLocation}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Dropoff Location</div>
                    <div className="font-medium text-luxury-charcoal">{bookingData.dropoffLocation}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Date</div>
                    <div className="font-medium text-luxury-charcoal">
                      {new Date(bookingData.pickupDate).toLocaleDateString('en-ZA', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Time</div>
                    <div className="font-medium text-luxury-charcoal">{bookingData.pickupTime}</div>
                  </div>
                </div>
              </div>

              {(bookingData.serviceType === 'chauffeur_day' || bookingData.serviceType === 'self_drive') && (
                <div>
                  <div className="text-sm text-gray-500 mb-1">Duration</div>
                  <div className="font-medium text-luxury-charcoal">
                    {bookingData.duration} {bookingData.duration === 1 ? 'Day' : 'Days'}
                  </div>
                </div>
              )}

              {bookingData.serviceType === 'self_drive' && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <div className="font-semibold mb-1">Security Deposit Required</div>
                      <div>R25,000 refundable deposit will be required upon vehicle collection.</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Upsell Section */}
          {!upsellApplied && (
            <div className="bg-gradient-to-r from-luxury-gold/10 to-yellow-50 border border-luxury-gold/20 rounded-2xl p-6 md:p-8 mb-6">
              <h2 className="text-xl font-semibold text-luxury-charcoal mb-4">Enhance Your Booking</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookingData.vehicleType === 'sedan' && bookingData.serviceType === 'transfer' && (
                  <button
                    onClick={() => handleUpsell('v_class')}
                    className="bg-white border-2 border-luxury-gold rounded-xl p-6 text-left hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-luxury-charcoal group-hover:text-luxury-gold transition-colors">
                        Upgrade to V-Class
                      </h3>
                      <span className="bg-luxury-gold text-luxury-charcoal text-xs font-bold px-2 py-1 rounded">
                        Most Booked
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Maximum comfort and flexibility for executives & groups
                    </p>
                    <div className="text-lg font-bold text-luxury-gold">
                      R{calculateUpsellPrice('v_class').toLocaleString()}
                    </div>
                  </button>
                )}
                
                {bookingData.serviceType === 'transfer' && (
                  <button
                    onClick={() => handleUpsell('day')}
                    className="bg-white border-2 border-luxury-gold rounded-xl p-6 text-left hover:shadow-lg transition-all group"
                  >
                    <h3 className="font-semibold text-luxury-charcoal group-hover:text-luxury-gold transition-colors mb-2">
                      Book by the Day
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Full-day chauffeur service for maximum flexibility
                    </p>
                    <div className="text-lg font-bold text-luxury-gold">
                      From R{calculateUpsellPrice('day').toLocaleString()}/day
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Price Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-xl font-semibold text-luxury-charcoal mb-6">Price Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Service</span>
                <span className="font-medium text-luxury-charcoal">
                  {getServiceTypeLabel(bookingData.serviceType)}
                </span>
              </div>

              {bookingData.distance > 0 && (
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-medium text-luxury-charcoal">
                    {bookingData.distance} km
                  </span>
                </div>
              )}

              <div className="pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-semibold text-luxury-charcoal">Total Amount</span>
                  <span className="text-3xl font-bold text-luxury-gold">
                    R{bookingData.totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-gray-600 mt-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-luxury-gold" />
                    <span>All-inclusive</span>
                  </div>
                  {bookingData.serviceType !== 'self_drive' && (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-luxury-gold" />
                      <span>Driver included</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-luxury-gold" />
                    <span>No hidden charges</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Instructions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-xl font-semibold text-luxury-charcoal mb-6">Payment Instructions</h2>
            
            <div className="bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="text-sm text-luxury-charcoal">
                  <div className="font-semibold mb-1">Immediate Payment Required</div>
                  <div>We can only assist once payment is received. Please complete your EFT payment as soon as possible.</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Payment Method
                </label>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-medium text-luxury-charcoal">
                  {paymentDetails.method}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bank
                </label>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-medium text-luxury-charcoal">
                  {paymentDetails.bank}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Name
                </label>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-medium text-luxury-charcoal">
                  {paymentDetails.accountName}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Type
                </label>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-medium text-luxury-charcoal">
                  {paymentDetails.accountType}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Number
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono font-medium text-luxury-charcoal">
                    {paymentDetails.accountNumber}
                  </div>
                  <button
                    onClick={() => copyToClipboard(paymentDetails.accountNumber, 'account')}
                    className="px-4 py-4 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-5 h-5" />
                    {copied && copiedField === 'account' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reference (Please use this)
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono font-medium text-luxury-charcoal">
                    ACME-{new Date().getTime().toString().slice(-6)}
                  </div>
                  <button
                    onClick={() => copyToClipboard(`ACME-${new Date().getTime().toString().slice(-6)}`, 'reference')}
                    className="px-4 py-4 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal rounded-lg font-semibold transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-5 h-5" />
                    {copied && copiedField === 'reference' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-xl font-semibold text-luxury-charcoal mb-6">Your Information</h2>
            
            {/* Error Message */}
            {submitError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="inline w-4 h-4 mr-1" />
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => {
                    setCustomerInfo({ ...customerInfo, name: e.target.value });
                    if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                  }}
                  placeholder="John Smith"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none ${
                    formErrors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-luxury-gold'
                  }`}
                  required
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Mail className="inline w-4 h-4 mr-1" />
                  Email Address *
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => {
                    setCustomerInfo({ ...customerInfo, email: e.target.value });
                    if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                  }}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none ${
                    formErrors.email ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-luxury-gold'
                  }`}
                  required
                />
                {formErrors.email && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Phone className="inline w-4 h-4 mr-1" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => {
                    setCustomerInfo({ ...customerInfo, phone: e.target.value });
                    if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                  }}
                  placeholder="+27 12 345 6789"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none ${
                    formErrors.phone ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-luxury-gold'
                  }`}
                  required
                />
                {formErrors.phone && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                )}
              </div>
            </div>
            <button
              onClick={handleSubmitBooking}
              disabled={submitting}
              className="w-full btn-gold flex items-center justify-center gap-2 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Confirm Booking</span>
                </>
              )}
            </button>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-xl font-semibold text-luxury-charcoal mb-4">Next Steps</h2>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-luxury-gold text-luxury-charcoal rounded-full flex items-center justify-center font-semibold text-sm">1</span>
                <span>Complete your EFT payment using the details above</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-luxury-gold text-luxury-charcoal rounded-full flex items-center justify-center font-semibold text-sm">2</span>
                <span>Send proof of payment to our team</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-luxury-gold text-luxury-charcoal rounded-full flex items-center justify-center font-semibold text-sm">3</span>
                <span>We will confirm your booking and provide pickup details</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </Layout>
  );
}
