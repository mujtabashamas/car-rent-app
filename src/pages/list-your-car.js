import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layout/Layout';
import { 
  Car, 
  DollarSign, 
  Image, 
  Shield, 
  Check, 
  ChevronRight, 
  ChevronLeft,
  Upload,
  X,
  AlertCircle,
  Loader2
} from 'lucide-react';

const CAR_MAKES = ['Ferrari', 'Lamborghini', 'Porsche', 'McLaren', 'Bentley', 'Rolls-Royce', 'Aston Martin', 'Mercedes-Benz', 'BMW', 'Audi', 'Tesla', 'Maserati', 'Jaguar', 'Range Rover', 'Other'];
const TRANSMISSIONS = ['Automatic', 'Manual', 'Semi-Automatic'];
const FUEL_TYPES = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'];
const RENTAL_TYPES = ['Daily', 'Weekly', 'Monthly', 'Flexible'];
const FEATURES = [
  'GPS Navigation', 'Bluetooth', 'Leather Seats', 'Sunroof', 
  'Heated Seats', 'Backup Camera', 'Apple CarPlay', 'Android Auto', 
  'Premium Sound System', 'Cruise Control', 'Parking Sensors', 
  'Keyless Entry', 'Push Start', 'Climate Control', 'Convertible', 
  'All-Wheel Drive', 'Sport Mode', 'Launch Control'
];

const STEPS = [
  { id: 1, title: 'Description', icon: Car, description: 'Tell us about your vehicle' },
  { id: 2, title: 'Pricing', icon: DollarSign, description: 'Set your rental rates' },
  { id: 3, title: 'Gallery', icon: Image, description: 'Upload photos' },
  { id: 4, title: 'Insurance', icon: Shield, description: 'Insurance details' }
];

export default function ListYourCarPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    // Step 1: Description
    make: '',
    model: '',
    variant: '',
    year: new Date().getFullYear(),
    suburb: '',
    city: '',
    state: '',
    registration: '',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 4,
    doors: 4,
    features: [],
    rentalType: 'Daily',
    description: '',
    instantBooking: false,
    
    // Step 2: Pricing
    pricePerDay: '',
    discountTwoDays: 5,
    discountThreeDays: 10,
    discountFourDays: 12,
    discountFiveDays: 15,
    discountSixDays: 18,
    discountWeekly: 20,
    securityDeposit: 500,
    
    // Step 3: Gallery
    images: [],
    
    // Step 4: Insurance
    insuranceProvider: '',
    policyNumber: '',
    expiryDate: '',
    insuranceConfirmed: false,
    
    // Owner Info
    ownerName: '',
    ownerEmail: '',
    ownerPhone: ''
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const toggleFeature = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleImageUpload = async (files) => {
    const newImages = [];
    for (const file of files) {
      // For MVP, we'll use placeholder images
      // In production, upload to cloud storage
      const placeholderImages = [
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800',
        'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'
      ];
      
      newImages.push({
        url: placeholderImages[Math.floor(Math.random() * placeholderImages.length)],
        name: file.name,
        isPrimary: formData.images.length === 0 && newImages.length === 0
      });
    }
    
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const setAsPrimary = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map((img, i) => ({
        ...img,
        isPrimary: i === index
      }))
    }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        if (!formData.make) return 'Please select a vehicle make';
        if (!formData.model) return 'Please enter vehicle model';
        if (!formData.year) return 'Please enter vehicle year';
        if (!formData.suburb) return 'Please enter vehicle location';
        return null;
      case 2:
        if (!formData.pricePerDay || formData.pricePerDay <= 0) return 'Please enter a valid price per day';
        return null;
      case 3:
        if (formData.images.length === 0) return 'Please upload at least one image';
        return null;
      case 4:
        if (!formData.ownerName) return 'Please enter your name';
        if (!formData.ownerEmail) return 'Please enter your email';
        return null;
      default:
        return null;
    }
  };

  const nextStep = () => {
    const validationError = validateStep(currentStep);
    if (validationError) {
      setError(validationError);
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, 4));
    setError('');
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setError('');
  };

  const handleSubmit = async (status = 'pending') => {
    const validationError = validateStep(currentStep);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const listingData = {
        make: formData.make,
        model: formData.model,
        variant: formData.variant,
        year: parseInt(formData.year),
        address: {
          suburb: formData.suburb,
          city: formData.city || formData.suburb,
          state: formData.state || 'NSW',
          country: 'Australia'
        },
        registration: formData.registration,
        transmission: formData.transmission,
        fuelType: formData.fuelType,
        seats: parseInt(formData.seats),
        doors: parseInt(formData.doors),
        features: formData.features,
        rentalType: formData.rentalType,
        description: formData.description,
        instantBooking: formData.instantBooking,
        pricePerDay: parseInt(formData.pricePerDay),
        discounts: {
          twoDays: parseInt(formData.discountTwoDays) || 5,
          threeDays: parseInt(formData.discountThreeDays) || 10,
          fourDays: parseInt(formData.discountFourDays) || 12,
          fiveDays: parseInt(formData.discountFiveDays) || 15,
          sixDays: parseInt(formData.discountSixDays) || 18,
          weekly: parseInt(formData.discountWeekly) || 20
        },
        securityDeposit: parseInt(formData.securityDeposit) || 500,
        images: formData.images.map(img => ({
          url: img.url,
          isPrimary: img.isPrimary
        })),
        insurance: {
          provider: formData.insuranceProvider,
          policyNumber: formData.policyNumber,
          expiryDate: formData.expiryDate ? new Date(formData.expiryDate) : null,
          confirmed: formData.insuranceConfirmed
        },
        owner: {
          name: formData.ownerName,
          email: formData.ownerEmail,
          phone: formData.ownerPhone,
          memberSince: new Date()
        },
        status
      };

      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(listingData)
      });

      if (!res.ok) {
        throw new Error('Failed to create listing');
      }

      const data = await res.json();
      
      // Redirect to success or listing page
      router.push(`/listings/${data.listing._id}?submitted=true`);
    } catch (err) {
      console.error('Submit error:', err);
      setError('Failed to submit listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-luxury-gradient py-8 md:py-12">
        <div className="absolute inset-0 bg-pattern-grid opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-3 md:mb-4">
              List Your Luxury Car
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto px-2">
              Share your premium vehicle and earn money when you're not using it. 
              Complete the form below to get started.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8 md:mb-12 px-2">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-4 md:top-6 left-0 right-0 h-0.5 bg-white/20">
                <div 
                  className="h-full bg-luxury-gold transition-all duration-500"
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                />
              </div>

              {STEPS.map((step) => (
                <div 
                  key={step.id}
                  className={`relative flex flex-col items-center flex-1 ${
                    step.id <= currentStep ? 'text-white' : 'text-white/50'
                  }`}
                >
                  <div 
                    className={`w-8 h-8 md:w-10 md:h-12 rounded-full flex items-center justify-center z-10 transition-all ${
                      step.id < currentStep 
                        ? 'bg-luxury-gold text-luxury-charcoal' 
                        : step.id === currentStep
                        ? 'bg-white text-luxury-charcoal'
                        : 'bg-white/20 text-white/50'
                    }`}
                  >
                    {step.id < currentStep ? (
                      <Check className="w-4 h-4 md:w-5 md:h-5" />
                    ) : (
                      <step.icon className="w-4 h-4 md:w-5 md:h-5" />
                    )}
                  </div>
                  <span className="mt-1.5 md:mt-2 text-xs md:text-sm font-medium text-center px-1">{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Content */}
      <div className="bg-white min-h-screen py-6 md:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 p-4 md:p-6 lg:p-8">
            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Step 1: Description */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Vehicle Description</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="form-label">Vehicle Make *</label>
                    <select
                      value={formData.make}
                      onChange={(e) => updateFormData('make', e.target.value)}
                      className="form-select"
                    >
                      <option value="">Select make</option>
                      {CAR_MAKES.map(make => (
                        <option key={make} value={make}>{make}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Model & Variant *</label>
                    <input
                      type="text"
                      value={formData.model}
                      onChange={(e) => updateFormData('model', e.target.value)}
                      placeholder="e.g., 911 Carrera S"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Year *</label>
                    <input
                      type="number"
                      value={formData.year}
                      onChange={(e) => updateFormData('year', e.target.value)}
                      min="1990"
                      max={new Date().getFullYear() + 1}
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Location (Suburb) *</label>
                    <input
                      type="text"
                      value={formData.suburb}
                      onChange={(e) => updateFormData('suburb', e.target.value)}
                      placeholder="e.g., Bondi"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Registration Number</label>
                    <input
                      type="text"
                      value={formData.registration}
                      onChange={(e) => updateFormData('registration', e.target.value)}
                      placeholder="e.g., ABC123"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Transmission</label>
                    <select
                      value={formData.transmission}
                      onChange={(e) => updateFormData('transmission', e.target.value)}
                      className="form-select"
                    >
                      {TRANSMISSIONS.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Fuel Type</label>
                    <select
                      value={formData.fuelType}
                      onChange={(e) => updateFormData('fuelType', e.target.value)}
                      className="form-select"
                    >
                      {FUEL_TYPES.map(f => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Rental Type</label>
                    <select
                      value={formData.rentalType}
                      onChange={(e) => updateFormData('rentalType', e.target.value)}
                      className="form-select"
                    >
                      {RENTAL_TYPES.map(r => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Seats</label>
                    <input
                      type="number"
                      value={formData.seats}
                      onChange={(e) => updateFormData('seats', e.target.value)}
                      min="2"
                      max="12"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Doors</label>
                    <input
                      type="number"
                      value={formData.doors}
                      onChange={(e) => updateFormData('doors', e.target.value)}
                      min="2"
                      max="6"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Vehicle Features</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {FEATURES.map((feature) => (
                      <label 
                        key={feature}
                        className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                          formData.features.includes(feature)
                            ? 'border-luxury-gold bg-luxury-gold/10'
                            : 'border-gray-300 hover:border-luxury-gold/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.features.includes(feature)}
                          onChange={() => toggleFeature(feature)}
                          className="hidden"
                        />
                        <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                          formData.features.includes(feature)
                            ? 'bg-luxury-gold border-luxury-gold'
                            : 'border-gray-300'
                        }`}>
                          {formData.features.includes(feature) && (
                            <Check className="w-3 h-3 text-luxury-charcoal" />
                          )}
                        </div>
                        <span className={`text-sm ${formData.features.includes(feature) ? 'text-luxury-charcoal font-medium' : 'text-gray-700'}`}>{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="form-label">Vehicle Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => updateFormData('description', e.target.value)}
                    rows={4}
                    placeholder="Describe your vehicle, its condition, and what makes it special..."
                    className="form-input"
                  />
                </div>

                <label className="flex items-center gap-3 p-4 bg-luxury-gold/10 rounded-lg cursor-pointer border border-luxury-gold/20">
                  <input
                    type="checkbox"
                    checked={formData.instantBooking}
                    onChange={(e) => updateFormData('instantBooking', e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-luxury-gold focus:ring-luxury-gold"
                  />
                  <div>
                    <span className="font-medium text-luxury-charcoal">Enable Instant Booking</span>
                    <p className="text-sm text-gray-600">
                      Allow renters to book immediately without approval
                    </p>
                  </div>
                </label>
              </div>
            )}

            {/* Step 2: Pricing */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Pricing Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="form-label">Price Per Day (AUD) *</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={formData.pricePerDay}
                        onChange={(e) => updateFormData('pricePerDay', e.target.value)}
                        placeholder="0"
                        min="50"
                        className="form-input pl-8"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Security Deposit (AUD)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={formData.securityDeposit}
                        onChange={(e) => updateFormData('securityDeposit', e.target.value)}
                        placeholder="500"
                        min="0"
                        className="form-input pl-8"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="form-label">Multi-Day Discounts (%)</label>
                  <p className="text-sm text-gray-500 mb-4">
                    Offer discounts for longer rentals to attract more bookings
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">2 Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountTwoDays}
                          onChange={(e) => updateFormData('discountTwoDays', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">3 Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountThreeDays}
                          onChange={(e) => updateFormData('discountThreeDays', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">4 Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountFourDays}
                          onChange={(e) => updateFormData('discountFourDays', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">5 Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountFiveDays}
                          onChange={(e) => updateFormData('discountFiveDays', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">6 Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountSixDays}
                          onChange={(e) => updateFormData('discountSixDays', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">7+ Days</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData.discountWeekly}
                          onChange={(e) => updateFormData('discountWeekly', e.target.value)}
                          min="0"
                          max="50"
                          className="form-input pr-8"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Preview */}
                {formData.pricePerDay && (
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h3 className="font-semibold mb-4">Price Preview</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[1, 3, 5, 7].map((days) => {
                        const discount = days === 1 ? 0 :
                          days === 3 ? formData.discountThreeDays :
                          days === 5 ? formData.discountFiveDays :
                          formData.discountWeekly;
                        const total = Math.round(formData.pricePerDay * days * (1 - discount / 100));
                        return (
                          <div key={days} className="text-center p-4 bg-white rounded-lg border border-gray-200">
                            <p className="text-sm text-gray-600">{days} {days === 1 ? 'day' : 'days'}</p>
                            <p className="text-xl font-bold text-luxury-charcoal">${total}</p>
                            {discount > 0 && (
                              <p className="text-xs text-luxury-gold font-semibold">-{discount}%</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Gallery */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-6">Vehicle Photos</h2>
                <p className="text-gray-600">
                  Upload high-quality photos of your vehicle. The first image will be used as the primary image.
                </p>

                {/* Upload Area */}
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-luxury-gold transition-colors cursor-pointer"
                  onClick={() => document.getElementById('image-upload').click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleImageUpload(e.dataTransfer.files);
                  }}
                >
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400 mb-2">
                    Drag and drop images here, or click to browse
                  </p>
                  <p className="text-sm text-gray-400">
                    PNG, JPG up to 10MB each
                  </p>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleImageUpload(e.target.files)}
                  />
                </div>

                {/* Image Preview Grid */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((image, index) => (
                      <div 
                        key={index}
                        className={`relative aspect-video rounded-lg overflow-hidden border-2 ${
                          image.isPrimary ? 'border-luxury-gold' : 'border-transparent'
                        }`}
                      >
                        <img 
                          src={image.url} 
                          alt={`Vehicle ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Primary Badge */}
                        {image.isPrimary && (
                          <span className="absolute top-2 left-2 bg-luxury-gold text-luxury-charcoal text-xs font-semibold px-2 py-1 rounded">
                            Primary
                          </span>
                        )}
                        
                        {/* Actions */}
                        <div className="absolute top-2 right-2 flex gap-1">
                          {!image.isPrimary && (
                            <button
                              onClick={() => setAsPrimary(index)}
                              className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow border border-gray-200 hover:bg-gray-50"
                              title="Set as primary"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => removeImage(index)}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow border border-gray-200 hover:bg-red-50 hover:text-red-500"
                            title="Remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Insurance & Owner Info */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold mb-6">Your Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label className="form-label">Your Name *</label>
                      <input
                        type="text"
                        value={formData.ownerName}
                        onChange={(e) => updateFormData('ownerName', e.target.value)}
                        placeholder="John Smith"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        value={formData.ownerEmail}
                        onChange={(e) => updateFormData('ownerEmail', e.target.value)}
                        placeholder="john@example.com"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.ownerPhone}
                        onChange={(e) => updateFormData('ownerPhone', e.target.value)}
                        placeholder="+61 400 000 000"
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-6">Insurance Details</h2>
                  <p className="text-gray-600 mb-6">
                    Provide your vehicle insurance details for verification
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label className="form-label">Insurance Provider</label>
                      <input
                        type="text"
                        value={formData.insuranceProvider}
                        onChange={(e) => updateFormData('insuranceProvider', e.target.value)}
                        placeholder="e.g., NRMA, Allianz"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Policy Number</label>
                      <input
                        type="text"
                        value={formData.policyNumber}
                        onChange={(e) => updateFormData('policyNumber', e.target.value)}
                        placeholder="Policy number"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) => updateFormData('expiryDate', e.target.value)}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-4 bg-luxury-gold/10 rounded-lg cursor-pointer mt-6 border border-luxury-gold/20">
                    <input
                      type="checkbox"
                      checked={formData.insuranceConfirmed}
                      onChange={(e) => updateFormData('insuranceConfirmed', e.target.checked)}
                      className="w-5 h-5 mt-0.5 rounded border-gray-300 text-luxury-gold focus:ring-luxury-gold"
                    />
                    <div>
                      <span className="font-medium text-luxury-charcoal">I confirm my vehicle is properly insured</span>
                      <p className="text-sm text-gray-600">
                        By checking this box, I confirm that my vehicle has valid comprehensive insurance 
                        that covers peer-to-peer car sharing.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-200">
              <div className="w-full sm:w-auto">
                {currentStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-600 hover:text-luxury-charcoal transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-sm md:text-base">Previous</span>
                  </button>
                )}
              </div>

              <div className="flex-1 sm:flex-none">
                {currentStep < 4 ? (
                  <button
                    onClick={nextStep}
                    className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 text-sm md:text-base px-4 md:px-6 py-2 md:py-3"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => handleSubmit('pending')}
                    disabled={loading}
                    className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 text-sm md:text-base px-4 md:px-6 py-2 md:py-3"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      'Submit for Approval'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
