import Link from 'next/link';
import { MapPin, Star, Fuel, Settings, Users, Zap } from 'lucide-react';

export default function ListingCard({ listing }) {
  const primaryImage = listing.images?.find(img => img.isPrimary)?.url || 
                       listing.images?.[0]?.url || 
                       'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800';

  return (
    <Link href={`/listings/${listing._id}`}>
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover group">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img 
            src={primaryImage}
            alt={`${listing.make} ${listing.model}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {listing.instantBooking && (
              <span className="bg-luxury-gold text-luxury-charcoal text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Instant
              </span>
            )}
            {listing.featured && (
              <span className="bg-luxury-charcoal text-white text-xs font-semibold px-3 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* Rating */}
          {listing.rating?.count > 0 && (
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
              <Star className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
              <span className="text-sm font-semibold">{listing.rating.average}</span>
              <span className="text-xs text-gray-500">({listing.rating.count})</span>
            </div>
          )}

          {/* Price overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-white/80 text-sm">{listing.year}</p>
                <h3 className="text-white font-display font-bold text-xl">
                  {listing.make} {listing.model}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-white text-2xl font-bold">${listing.pricePerDay}</p>
                <p className="text-white/70 text-sm">per day</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Location */}
          <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span>
              {listing.address?.suburb || listing.address?.city || 'New York'}, {listing.address?.state || 'NY'}
            </span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-4">
            <div className="flex items-center gap-1">
              <Settings className="w-4 h-4" />
              <span>{listing.transmission}</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="w-4 h-4" />
              <span>{listing.fuelType}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{listing.seats} seats</span>
            </div>
          </div>

          {/* Description */}
          {listing.description && (
            <p className="text-gray-500 text-sm line-clamp-2">
              {listing.description}
            </p>
          )}

          {/* Owner info */}
          {listing.owner?.name && (
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
              <div className="w-8 h-8 bg-luxury-charcoal rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {listing.owner.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">{listing.owner.name}</p>
                <p className="text-xs text-gray-500">{listing.owner.responseRate || 95}% response rate</p>
              </div>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
