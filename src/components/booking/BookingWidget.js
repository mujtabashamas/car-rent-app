import { useState, useEffect } from 'react';
import { MapPin, Calendar, Clock, Users, Car, ArrowRight, CheckCircle } from 'lucide-react';

const AIRPORTS = [
  { code: 'JNB', name: 'OR Tambo International (JNB)', type: 'airport' },
  { code: 'HLA', name: 'Lanseria International (HLA)', type: 'airport' },
  { code: 'PRY', name: 'Wonderboom Airport (PRY)', type: 'airport' },
];

const SERVICE_TYPES = {
  TRANSFER: 'transfer',
  CHAUFFEUR_DAY: 'chauffeur_day',
  SELF_DRIVE: 'self_drive'
};

const VEHICLE_TYPES = {
  SEDAN: 'sedan',
  V_CLASS: 'v_class'
};

export default function BookingWidget() {
  const [serviceType, setServiceType] = useState(SERVICE_TYPES.TRANSFER);
  const [vehicleType, setVehicleType] = useState(VEHICLE_TYPES.SEDAN);
  const [chauffeurType, setChauffeurType] = useState('chauffeur'); // 'chauffeur' or 'self_drive'
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [duration, setDuration] = useState(1); // For day bookings
  const [distance, setDistance] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showBreakdown, setShowBreakdown] = useState(false);

  // Pricing constants
  const PRICE_PER_KM_MIN = 23;
  const PRICE_PER_KM_MAX = 28;
  const V_CLASS_DAILY_RATES = {
    1: 9500,
    2: 8500,
    3: 7500 // 3+ days
  };
  const V_CLASS_KM_INCLUDED = 200;
  const V_CLASS_KM_RATE = 28;
  const SELF_DRIVE_DEPOSIT = 25000;

  // Calculate distance (simplified - in production, use Google Maps API)
  useEffect(() => {
    if (pickupLocation && dropoffLocation && serviceType === SERVICE_TYPES.TRANSFER) {
      // Placeholder: calculate distance
      // In production, use Google Maps Distance Matrix API
      const estimatedDistance = Math.floor(Math.random() * 100) + 20; // 20-120 km
      setDistance(estimatedDistance);
    }
  }, [pickupLocation, dropoffLocation, serviceType]);

  // Calculate pricing
  useEffect(() => {
    let price = 0;

    if (serviceType === SERVICE_TYPES.TRANSFER) {
      // Distance-based pricing: R23-R28 per km
      const pricePerKm = (PRICE_PER_KM_MIN + PRICE_PER_KM_MAX) / 2;
      price = distance * pricePerKm;
    } else if (serviceType === SERVICE_TYPES.CHAUFFEUR_DAY || serviceType === SERVICE_TYPES.SELF_DRIVE) {
      // V-Class daily pricing
      const dailyRate = duration === 1 
        ? V_CLASS_DAILY_RATES[1]
        : duration === 2 
        ? V_CLASS_DAILY_RATES[2]
        : V_CLASS_DAILY_RATES[3];
      
      price = dailyRate * duration;

      // Add extra mileage if applicable (only for day bookings)
      if (distance > V_CLASS_KM_INCLUDED * duration) {
        const extraKm = distance - (V_CLASS_KM_INCLUDED * duration);
        price += extraKm * V_CLASS_KM_RATE;
      }
    }

    setTotalPrice(Math.round(price));
  }, [serviceType, distance, duration]);

  const handleServiceTypeChange = (type) => {
    setServiceType(type);
    if (type === SERVICE_TYPES.CHAUFFEUR_DAY || type === SERVICE_TYPES.SELF_DRIVE) {
      setVehicleType(VEHICLE_TYPES.V_CLASS);
      setChauffeurType(type === SERVICE_TYPES.SELF_DRIVE ? 'self_drive' : 'chauffeur');
    } else {
      setVehicleType(VEHICLE_TYPES.SEDAN);
    }
  };

  const handleBookNow = () => {
    // Validate required fields
    if (!pickupLocation || !pickupLocation.trim()) {
      alert('Please enter a pickup location');
      return;
    }
    
    if (!dropoffLocation || !dropoffLocation.trim()) {
      alert('Please enter a dropoff location');
      return;
    }
    
    if (!pickupDate) {
      alert('Please select a pickup date');
      return;
    }
    
    if (!pickupTime) {
      alert('Please select a pickup time');
      return;
    }
    
    // Check if date is in the past
    const selectedDate = new Date(pickupDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        alert('Please select a future date');
        return;
      }
    
    // Navigate to quote/invoice page
    const bookingData = {
      serviceType,
      vehicleType,
      chauffeurType,
      pickupLocation: pickupLocation.trim(),
      dropoffLocation: dropoffLocation.trim(),
      pickupDate,
      pickupTime,
      duration,
      distance,
      totalPrice
    };
    
    // Store in sessionStorage and redirect
    sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
    window.location.href = '/quote';
  };

  const extraKm = serviceType !== SERVICE_TYPES.TRANSFER && distance > V_CLASS_KM_INCLUDED * duration
    ? distance - (V_CLASS_KM_INCLUDED * duration)
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-luxury-charcoal mb-2">
          Book Your Transfer
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          Discreet. Reliable. Impeccably timed.
        </p>
      </div>

      {/* Service Type Selection */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-luxury-charcoal mb-3">
          Service Type
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            onClick={() => handleServiceTypeChange(SERVICE_TYPES.TRANSFER)}
            className={`p-4 rounded-xl border-2 transition-all text-left ${
              serviceType === SERVICE_TYPES.TRANSFER
                ? 'border-luxury-gold bg-luxury-gold/10'
                : 'border-gray-200 hover:border-luxury-gold/50'
            }`}
          >
            <div className="font-semibold text-luxury-charcoal mb-1">Airport Transfer</div>
            <div className="text-xs text-gray-600">Point-to-point transfers</div>
          </button>
          
          <button
            onClick={() => handleServiceTypeChange(SERVICE_TYPES.CHAUFFEUR_DAY)}
            className={`p-4 rounded-xl border-2 transition-all text-left relative ${
              serviceType === SERVICE_TYPES.CHAUFFEUR_DAY
                ? 'border-luxury-gold bg-luxury-gold/10'
                : 'border-gray-200 hover:border-luxury-gold/50'
            }`}
          >
            {vehicleType === VEHICLE_TYPES.V_CLASS && (
              <span className="absolute top-2 right-2 bg-luxury-gold text-luxury-charcoal text-xs font-bold px-2 py-0.5 rounded">
                Most Booked
              </span>
            )}
            <div className="font-semibold text-luxury-charcoal mb-1">Chauffeur by Day</div>
            <div className="text-xs text-gray-600">Best value for comfort</div>
          </button>
          
          <button
            onClick={() => handleServiceTypeChange(SERVICE_TYPES.SELF_DRIVE)}
            className={`p-4 rounded-xl border-2 transition-all text-left ${
              serviceType === SERVICE_TYPES.SELF_DRIVE
                ? 'border-luxury-gold bg-luxury-gold/10'
                : 'border-gray-200 hover:border-luxury-gold/50'
            }`}
          >
            <div className="font-semibold text-luxury-charcoal mb-1">Self-Drive</div>
            <div className="text-xs text-gray-600">V-Class rental</div>
          </button>
        </div>
      </div>

      {/* Vehicle Selection (only for transfers) */}
      {serviceType === SERVICE_TYPES.TRANSFER && (
        <div className="mb-6">
          <label className="block text-sm font-semibold text-luxury-charcoal mb-3">
            Vehicle
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setVehicleType(VEHICLE_TYPES.SEDAN)}
              className={`p-4 rounded-xl border-2 transition-all ${
                vehicleType === VEHICLE_TYPES.SEDAN
                  ? 'border-luxury-gold bg-luxury-gold/10'
                  : 'border-gray-200 hover:border-luxury-gold/50'
              }`}
            >
              <div className="font-semibold text-luxury-charcoal text-sm">Executive Sedan</div>
              <div className="text-xs text-gray-600 mt-1">BMW & Mercedes-Benz</div>
            </button>
            
            <button
              onClick={() => setVehicleType(VEHICLE_TYPES.V_CLASS)}
              className={`p-4 rounded-xl border-2 transition-all relative ${
                vehicleType === VEHICLE_TYPES.V_CLASS
                  ? 'border-luxury-gold bg-luxury-gold/10'
                  : 'border-gray-200 hover:border-luxury-gold/50'
              }`}
            >
              <span className="absolute top-2 right-2 bg-luxury-gold text-luxury-charcoal text-xs font-bold px-2 py-0.5 rounded">
                Most Booked
              </span>
              <div className="font-semibold text-luxury-charcoal text-sm">Mercedes V-Class</div>
              <div className="text-xs text-gray-600 mt-1">Best value for flexibility</div>
            </button>
          </div>
        </div>
      )}

      {/* Pickup Location */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-luxury-charcoal mb-2">
          Pickup Location
        </label>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder={serviceType === SERVICE_TYPES.TRANSFER ? "Select airport or enter address" : "Enter pickup address"}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold outline-none"
            list="airports"
          />
          <datalist id="airports">
            {AIRPORTS.map(airport => (
              <option key={airport.code} value={airport.name} />
            ))}
          </datalist>
        </div>
      </div>

      {/* Dropoff Location */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-luxury-charcoal mb-2">
          Dropoff Location
        </label>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={dropoffLocation}
            onChange={(e) => setDropoffLocation(e.target.value)}
            placeholder="Enter destination address"
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold outline-none"
          />
        </div>
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-luxury-charcoal mb-2">
            <Calendar className="inline w-4 h-4 mr-1" />
            Date
          </label>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-luxury-charcoal mb-2">
            <Clock className="inline w-4 h-4 mr-1" />
            Time
          </label>
          <input
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold outline-none"
          />
        </div>
      </div>

      {/* Duration (for day bookings) */}
      {(serviceType === SERVICE_TYPES.CHAUFFEUR_DAY || serviceType === SERVICE_TYPES.SELF_DRIVE) && (
        <div className="mb-4">
          <label className="block text-sm font-semibold text-luxury-charcoal mb-2">
            Duration (Days)
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold outline-none"
          >
            <option value={1}>1 Day</option>
            <option value={2}>2 Days</option>
            <option value={3}>3 Days</option>
            <option value={4}>4 Days</option>
            <option value={5}>5 Days</option>
            <option value={6}>6 Days</option>
            <option value={7}>7+ Days</option>
          </select>
        </div>
      )}

      {/* Self-Drive Deposit Notice */}
      {serviceType === SERVICE_TYPES.SELF_DRIVE && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <div className="font-semibold mb-1">Refundable Security Deposit Required</div>
              <div>R{SELF_DRIVE_DEPOSIT.toLocaleString()} fully refundable deposit</div>
            </div>
          </div>
        </div>
      )}

      {/* Price Display */}
      <div className="mb-6 p-6 bg-luxury-gold/10 rounded-xl border border-luxury-gold/20">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-sm text-gray-600">Total Price</div>
            <div className="text-3xl font-bold text-luxury-charcoal">
              R{totalPrice.toLocaleString()}
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-600 space-y-1 mt-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-luxury-gold" />
            <span>All-inclusive</span>
          </div>
          {serviceType !== SERVICE_TYPES.SELF_DRIVE && (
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
        
        {/* Show breakdown only if extra mileage */}
        {extraKm > 0 && (
          <button
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="mt-3 text-xs text-luxury-gold hover:underline"
          >
            {showBreakdown ? 'Hide' : 'Show'} price breakdown
          </button>
        )}
        
        {showBreakdown && extraKm > 0 && (
          <div className="mt-3 pt-3 border-t border-luxury-gold/20 text-xs text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Daily rate ({duration} day{duration > 1 ? 's' : ''})</span>
              <span>R{(V_CLASS_DAILY_RATES[duration >= 3 ? 3 : duration] * duration).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Extra mileage ({extraKm} km @ R{V_CLASS_KM_RATE}/km)</span>
              <span>R{(extraKm * V_CLASS_KM_RATE).toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Book Now Button */}
      <button
        onClick={handleBookNow}
        disabled={!pickupLocation || !dropoffLocation || !pickupDate || !pickupTime}
        className="w-full btn-gold flex items-center justify-center gap-2 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Book Now
        <ArrowRight className="w-5 h-5" />
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Complete your booking in under 60 seconds
      </p>
    </div>
  );
}
