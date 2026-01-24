import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { MapPin, Calendar, Search, ChevronDown } from 'lucide-react';

export default function SearchBar({ variant = 'hero' }) {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const startDateInputRef = useRef(null);
  const endDateInputRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowLocationDropdown(false);
      }
    };

    if (showLocationDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLocationDropdown]);

  const popularLocations = [
    'New York, NY',
    'Los Angeles, CA',
    'Miami, FL',
    'Chicago, IL',
    'San Francisco, CA',
    'Las Vegas, NV',
    'Boston, MA',
    'Seattle, WA'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('city', location);
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);
    
    router.push(`/listings?${params.toString()}`);
  };

  const isHero = variant === 'hero';

  // Get today's date for min attribute
  const today = new Date().toISOString().split('T')[0];

  // Format date for display
  const formatDateDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <form 
      onSubmit={handleSearch}
      className={`
        ${isHero 
          ? 'bg-white rounded-2xl shadow-2xl p-3 md:p-4' 
          : 'bg-white rounded-xl shadow-lg p-3'
        }
      `}
    >
      <div className={`
        flex flex-col gap-3
        ${isHero ? '' : 'sm:flex-row'}
      `}>
        {/* Location Dropdown */}
        <div 
          ref={dropdownRef}
          className={`
            relative flex-1
            ${isHero ? 'w-full' : ''}
          `}
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10">
            <MapPin className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            className={`
              w-full pl-12 pr-10 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none text-left cursor-pointer
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
              ${location ? 'text-gray-900' : 'text-gray-500'}
              ${showLocationDropdown ? 'border-luxury-gold ring-2 ring-luxury-gold/20' : 'hover:border-gray-300'}
            `}
          >
            {location || 'Select pickup location'}
          </button>
          <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform pointer-events-none ${showLocationDropdown ? 'rotate-180' : ''}`} />
          
          {showLocationDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border-2 border-gray-200 z-20 max-h-60 overflow-y-auto">
              {popularLocations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setLocation(loc);
                    setShowLocationDropdown(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors text-sm md:text-base text-gray-900 font-medium flex items-center gap-2 first:rounded-t-xl last:rounded-b-xl"
                >
                  <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                  <span>{loc}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Start Date */}
        <div className={`
          relative flex-shrink-0
          ${isHero ? 'w-full' : 'w-full sm:w-auto'}
        `}>
          <button
            type="button"
            onClick={() => {
              if (startDateInputRef.current) {
                startDateInputRef.current.focus();
                startDateInputRef.current.click();
              }
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-luxury-gold transition-colors z-10 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
          </button>
          <input
            ref={startDateInputRef}
            type="date"
            value={startDate}
            min={today}
            onChange={(e) => setStartDate(e.target.value)}
            className={`
              w-full pl-12 pr-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none cursor-pointer hover:border-gray-300
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
              ${startDate ? 'text-gray-900' : 'text-gray-500'}
            `}
            style={{ colorScheme: 'light' }}
            placeholder="Start date"
            onFocus={(e) => {
              e.preventDefault();
              e.target.blur();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.target.showPicker?.();
            }}
          />
          {startDate && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-gray-400 hidden sm:block">
              {formatDateDisplay(startDate)}
            </div>
          )}
        </div>

        {/* End Date */}
        <div className={`
          relative flex-shrink-0
          ${isHero ? 'w-full' : 'w-full sm:w-auto'}
        `}>
          <button
            type="button"
            onClick={() => {
              if (endDateInputRef.current) {
                endDateInputRef.current.focus();
                endDateInputRef.current.click();
              }
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-luxury-gold transition-colors z-10 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
          </button>
          <input
            ref={endDateInputRef}
            type="date"
            value={endDate}
            min={startDate || today}
            onChange={(e) => setEndDate(e.target.value)}
            className={`
              w-full pl-12 pr-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none cursor-pointer hover:border-gray-300
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
              ${endDate ? 'text-gray-900' : 'text-gray-500'}
            `}
            style={{ colorScheme: 'light' }}
            placeholder="End date"
            onFocus={(e) => {
              e.preventDefault();
              e.target.blur();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.target.showPicker?.();
            }}
          />
          {endDate && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-gray-400 hidden sm:block">
              {formatDateDisplay(endDate)}
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className={`
            bg-luxury-charcoal hover:bg-luxury-midnight text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all flex-shrink-0
            ${isHero 
              ? 'px-8 py-4 text-base' 
              : 'px-6 py-3 text-sm w-full sm:w-auto'
            }
          `}
        >
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
}
