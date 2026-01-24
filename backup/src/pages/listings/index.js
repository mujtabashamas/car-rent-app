import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layout/Layout';
import ListingCard from '@/components/listings/ListingCard';
import SearchBar from '@/components/search/SearchBar';
import { 
  Filter, 
  X, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Car,
  Grid3X3,
  List,
  SlidersHorizontal
} from 'lucide-react';

const CAR_MAKES = ['Ferrari', 'Lamborghini', 'Porsche', 'McLaren', 'Bentley', 'Rolls-Royce', 'Aston Martin', 'Mercedes-Benz', 'BMW', 'Audi', 'Tesla', 'Maserati', 'Jaguar', 'Range Rover'];
const TRANSMISSIONS = ['Automatic', 'Manual', 'Semi-Automatic'];
const FUEL_TYPES = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'];
const SEAT_OPTIONS = [2, 4, 5, 6, 7];
const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' }
];

export default function ListingsPage() {
  const router = useRouter();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Filters state
  const [filters, setFilters] = useState({
    make: '',
    minPrice: '',
    maxPrice: '',
    transmission: '',
    fuelType: '',
    seats: '',
    city: '',
    sort: 'createdAt'
  });

  useEffect(() => {
    // Initialize filters from URL query params
    const { make, minPrice, maxPrice, transmission, fuelType, seats, city, sort, page } = router.query;
    setFilters({
      make: make || '',
      minPrice: minPrice || '',
      maxPrice: maxPrice || '',
      transmission: transmission || '',
      fuelType: fuelType || '',
      seats: seats || '',
      city: city || '',
      sort: sort || 'createdAt'
    });
    fetchListings(parseInt(page) || 1);
  }, [router.query]);

  const fetchListings = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      params.set('limit', '12');
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });

      // Also include URL query params
      Object.entries(router.query).forEach(([key, value]) => {
        if (value && !params.has(key)) params.set(key, value);
      });

      const res = await fetch(`/api/listings?${params.toString()}`);
      const data = await res.json();
      
      setListings(data.listings || []);
      setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    const query = { ...filters };
    Object.keys(query).forEach(key => {
      if (!query[key]) delete query[key];
    });
    router.push({ pathname: '/listings', query });
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      make: '',
      minPrice: '',
      maxPrice: '',
      transmission: '',
      fuelType: '',
      seats: '',
      city: '',
      sort: 'createdAt'
    });
    router.push('/listings');
  };

  const goToPage = (page) => {
    router.push({
      pathname: '/listings',
      query: { ...router.query, page }
    });
  };

  const activeFilterCount = Object.values(filters).filter(v => v && v !== 'createdAt').length;

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-luxury-charcoal py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Browse Luxury Cars
          </h1>
          <SearchBar variant="compact" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                {activeFilterCount > 0 && (
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-luxury-gold hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Make Filter */}
              <div className="mb-6">
                <label className="form-label">Make</label>
                <select 
                  value={filters.make}
                  onChange={(e) => setFilters({ ...filters, make: e.target.value })}
                  className="form-select"
                >
                  <option value="">All Makes</option>
                  {CAR_MAKES.map(make => (
                    <option key={make} value={make}>{make}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="form-label">Price Range (per day)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="form-input"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Transmission */}
              <div className="mb-6">
                <label className="form-label">Transmission</label>
                <select 
                  value={filters.transmission}
                  onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                  className="form-select"
                >
                  <option value="">All</option>
                  {TRANSMISSIONS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type */}
              <div className="mb-6">
                <label className="form-label">Fuel Type</label>
                <select 
                  value={filters.fuelType}
                  onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
                  className="form-select"
                >
                  <option value="">All</option>
                  {FUEL_TYPES.map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Seats */}
              <div className="mb-6">
                <label className="form-label">Minimum Seats</label>
                <select 
                  value={filters.seats}
                  onChange={(e) => setFilters({ ...filters, seats: e.target.value })}
                  className="form-select"
                >
                  <option value="">Any</option>
                  {SEAT_OPTIONS.map(s => (
                    <option key={s} value={s}>{s}+ seats</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={applyFilters}
                className="btn-gold w-full"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <p className="text-gray-600">
                  <span className="font-semibold text-luxury-charcoal">{pagination.total}</span> cars available
                </p>
                
                {/* Mobile Filter Button */}
                <button 
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-luxury-gold text-luxury-charcoal text-xs font-bold px-2 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <select
                  value={filters.sort}
                  onChange={(e) => {
                    setFilters({ ...filters, sort: e.target.value });
                    router.push({
                      pathname: '/listings',
                      query: { ...router.query, sort: e.target.value }
                    });
                  }}
                  className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm"
                >
                  {SORT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* View Toggle */}
                <div className="hidden md:flex bg-white rounded-lg shadow-sm overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-luxury-charcoal text-white' : 'text-gray-500'}`}
                  >
                    <Grid3X3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-luxury-charcoal text-white' : 'text-gray-500'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters Tags */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.make && (
                  <span className="inline-flex items-center gap-1 bg-luxury-gold/10 text-luxury-charcoal px-3 py-1 rounded-full text-sm">
                    {filters.make}
                    <button onClick={() => setFilters({ ...filters, make: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {(filters.minPrice || filters.maxPrice) && (
                  <span className="inline-flex items-center gap-1 bg-luxury-gold/10 text-luxury-charcoal px-3 py-1 rounded-full text-sm">
                    ${filters.minPrice || '0'} - ${filters.maxPrice || '∞'}
                    <button onClick={() => setFilters({ ...filters, minPrice: '', maxPrice: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.transmission && (
                  <span className="inline-flex items-center gap-1 bg-luxury-gold/10 text-luxury-charcoal px-3 py-1 rounded-full text-sm">
                    {filters.transmission}
                    <button onClick={() => setFilters({ ...filters, transmission: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.fuelType && (
                  <span className="inline-flex items-center gap-1 bg-luxury-gold/10 text-luxury-charcoal px-3 py-1 rounded-full text-sm">
                    {filters.fuelType}
                    <button onClick={() => setFilters({ ...filters, fuelType: '' })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* Listings Grid */}
            {loading ? (
              <div className={`grid ${viewMode === 'grid' ? 'md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden">
                    <div className="h-56 animate-shimmer" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-gray-200 rounded animate-shimmer w-1/2" />
                      <div className="h-6 bg-gray-200 rounded animate-shimmer w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : listings.length > 0 ? (
              <div className={`grid ${viewMode === 'grid' ? 'md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {listings.map((listing) => (
                  <ListingCard key={listing._id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No cars found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search criteria</p>
                <button onClick={clearFilters} className="btn-outline">
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => goToPage(pagination.page - 1)}
                  disabled={pagination.page <= 1}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {[...Array(pagination.pages)].map((_, i) => {
                  const page = i + 1;
                  if (
                    page === 1 ||
                    page === pagination.pages ||
                    (page >= pagination.page - 1 && page <= pagination.page + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                          page === pagination.page
                            ? 'bg-luxury-charcoal text-white'
                            : 'border border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  } else if (
                    page === pagination.page - 2 ||
                    page === pagination.page + 2
                  ) {
                    return <span key={page} className="px-2">...</span>;
                  }
                  return null;
                })}
                
                <button
                  onClick={() => goToPage(pagination.page + 1)}
                  disabled={pagination.page >= pagination.pages}
                  className="p-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Same filter content as sidebar */}
              <div className="space-y-6">
                <div>
                  <label className="form-label">Make</label>
                  <select 
                    value={filters.make}
                    onChange={(e) => setFilters({ ...filters, make: e.target.value })}
                    className="form-select"
                  >
                    <option value="">All Makes</option>
                    {CAR_MAKES.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Price Range</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                      className="form-input"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Transmission</label>
                  <select 
                    value={filters.transmission}
                    onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                    className="form-select"
                  >
                    <option value="">All</option>
                    {TRANSMISSIONS.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Fuel Type</label>
                  <select 
                    value={filters.fuelType}
                    onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
                    className="form-select"
                  >
                    <option value="">All</option>
                    {FUEL_TYPES.map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Minimum Seats</label>
                  <select 
                    value={filters.seats}
                    onChange={(e) => setFilters({ ...filters, seats: e.target.value })}
                    className="form-select"
                  >
                    <option value="">Any</option>
                    {SEAT_OPTIONS.map(s => (
                      <option key={s} value={s}>{s}+ seats</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button onClick={clearFilters} className="btn-outline flex-1">
                  Clear
                </button>
                <button onClick={applyFilters} className="btn-gold flex-1">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
