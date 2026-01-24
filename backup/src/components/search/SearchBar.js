import { useState } from 'react';
import { useRouter } from 'next/router';
import { MapPin, Calendar, Search } from 'lucide-react';

export default function SearchBar({ variant = 'hero' }) {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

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
        flex flex-row ${isHero ? 'xl:flex-col' : 'lg:flex-col'} gap-3
      `}>
        {/* Location */}
        <div className={`
          flex-1 relative
          ${isHero ? 'min-w-0 lg:min-w-[220px]' : ''}
        `}>
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <MapPin className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Enter pickup location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={`
              w-full pl-12 pr-4 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
            `}
          />
        </div>

        {/* Start Date */}
        <div className={`
          relative flex-shrink-0 w-full
        `}>
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10">
            <Calendar className="w-5 h-5" />
          </div>
          <input
            type="date"
            value={startDate}
            min={today}
            onChange={(e) => setStartDate(e.target.value)}
            className={`
              w-full pl-12 pr-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none appearance-none cursor-pointer
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
            `}
            style={{ colorScheme: 'light' }}
          />
        </div>

        {/* End Date */}
        <div className={`
          relative flex-shrink-0
          w-full
        `}>
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10">
            <Calendar className="w-5 h-5" />
          </div>
          <input
            type="date"
            value={endDate}
            min={startDate || today}
            onChange={(e) => setEndDate(e.target.value)}
            className={`
              w-full pl-12 pr-3 bg-gray-50 rounded-xl border border-gray-200 focus:bg-white focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none appearance-none cursor-pointer
              ${isHero ? 'py-4 text-base' : 'py-3 text-sm'}
            `}
            style={{ colorScheme: 'light' }}
          />
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className={`
            bg-luxury-charcoal hover:bg-luxury-midnight text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all flex-shrink-0
            ${isHero 
              ? 'px-8 py-4' 
              : 'px-6 py-3'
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
