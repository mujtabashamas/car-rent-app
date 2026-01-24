import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';
import { 
  CheckCircle, 
  XCircle, 
  Eye, 
  Clock,
  MapPin,
  Settings,
  Fuel,
  Users,
  DollarSign
} from 'lucide-react';

export default function AdminPendingPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedListing, setSelectedListing] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  useEffect(() => {
    fetchPendingListings();
  }, []);

  const fetchPendingListings = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/listings?status=pending', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });

      if (res.ok) {
        const data = await res.json();
        setListings(data.listings || []);
      }
    } catch (error) {
      console.error('Failed to fetch pending listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`/api/admin/listings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ status: 'approved' })
      });

      if (res.ok) {
        fetchPendingListings();
      }
    } catch (error) {
      console.error('Failed to approve listing:', error);
    }
  };

  const handleReject = async () => {
    if (!selectedListing) return;

    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`/api/admin/listings/${selectedListing._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ 
          status: 'rejected',
          rejectionReason
        })
      });

      if (res.ok) {
        setShowRejectModal(false);
        setSelectedListing(null);
        setRejectionReason('');
        fetchPendingListings();
      }
    } catch (error) {
      console.error('Failed to reject listing:', error);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-luxury-charcoal">Pending Approvals</h2>
        <p className="text-gray-600">Review and approve new listing submissions</p>
      </div>

      {loading ? (
        <div className="grid gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-gray-200">
              <div className="flex gap-6">
                <div className="w-48 h-32 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 bg-gray-200 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : listings.length > 0 ? (
        <div className="grid gap-6">
          {listings.map((listing) => (
            <div key={listing._id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-64 h-48 md:h-auto flex-shrink-0">
                  <img
                    src={listing.images?.[0]?.url || 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400'}
                    alt={`${listing.make} ${listing.model}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-yellow-700 font-medium">
                          Submitted {new Date(listing.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-luxury-charcoal">
                        {listing.year} {listing.make} {listing.model}
                      </h3>
                      <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
                        <MapPin className="w-4 h-4" />
                        <span>{listing.address?.suburb || listing.address?.city || 'Unknown'}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-luxury-charcoal">
                        ${listing.pricePerDay}
                      </p>
                      <p className="text-sm text-gray-600">per day</p>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Settings className="w-4 h-4" />
                      <span>{listing.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Fuel className="w-4 h-4" />
                      <span>{listing.fuelType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Users className="w-4 h-4" />
                      <span>{listing.seats} seats</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <DollarSign className="w-4 h-4" />
                      <span>${listing.securityDeposit || 500} deposit</span>
                    </div>
                  </div>

                  {/* Owner */}
                  <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="w-10 h-10 bg-luxury-charcoal rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {listing.owner?.name?.charAt(0) || 'O'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{listing.owner?.name || 'Unknown Owner'}</p>
                      <p className="text-sm text-gray-600">{listing.owner?.email || 'No email'}</p>
                    </div>
                  </div>

                  {/* Description */}
                  {listing.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {listing.description}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleApprove(listing._id)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setSelectedListing(listing);
                        setShowRejectModal(true);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </button>
                    <Link
                      href={`/listings/${listing._id}`}
                      target="_blank"
                      className="p-3 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-100 hover:border-luxury-gold transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">All caught up!</h3>
          <p className="text-gray-600">No pending listings to review at the moment.</p>
        </div>
      )}

      {/* Rejection Modal */}
      {showRejectModal && selectedListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowRejectModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-gray-200">
            <h3 className="text-xl font-semibold mb-4 text-luxury-charcoal">Reject Listing</h3>
            <p className="text-gray-600 mb-4">
              You are about to reject the listing for <strong>{selectedListing.make} {selectedListing.model}</strong>.
              Please provide a reason for rejection.
            </p>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Reason for rejection (optional)"
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/20 bg-white"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowRejectModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition-colors text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
              >
                Reject Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
