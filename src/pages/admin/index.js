import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import Link from 'next/link';
import { 
  Car, 
  Clock, 
  CheckCircle, 
  Star,
  ArrowRight,
  Eye,
  X as CloseIcon
} from 'lucide-react';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      
      // Fetch bookings data
      const res = await fetch('/api/bookings', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (res.ok) {
        const data = await res.json();
        const bookings = data.bookings || [];
        
        // Calculate analytics from bookings
        const analytics = {
          overview: {
            totalBookings: bookings.length,
            pendingBookings: bookings.filter(b => b.status === 'pending').length,
            confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
            completedBookings: bookings.filter(b => b.status === 'completed').length,
            totalRevenue: bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0),
            avgBookingValue: bookings.length > 0 
              ? Math.round(bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0) / bookings.length)
              : 0
          },
          recentBookings: bookings.slice(0, 10) // Get 10 most recent
        };
        
        setAnalytics(analytics);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-gray-200">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
              <div className="h-8 bg-gray-200 rounded w-3/4" />
            </div>
          ))}
        </div>
      </AdminLayout>
    );
  }

  const overview = analytics?.overview || {};
  const recentBookings = analytics?.recentBookings || [];

  const statCards = [
    {
      title: 'Total Bookings',
      value: overview.totalBookings || 0,
      icon: Car,
      color: 'bg-luxury-gold',
      link: '/admin'
    },
    {
      title: 'Pending Bookings',
      value: overview.pendingBookings || 0,
      icon: Clock,
      color: 'bg-yellow-500',
      link: '/admin',
      urgent: true
    },
    {
      title: 'Confirmed Bookings',
      value: overview.confirmedBookings || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
      link: '/admin'
    },
    {
      title: 'Completed Bookings',
      value: overview.completedBookings || 0,
      icon: Star,
      color: 'bg-luxury-gold',
      link: '/admin'
    }
  ];

  return (
    <AdminLayout>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <Link
            key={stat.title}
            href={stat.link}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              {stat.urgent && stat.value > 0 && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
                  Needs attention
                </span>
              )}
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-luxury-charcoal">
              {stat.value.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
              <Car className="w-6 h-6 text-luxury-gold" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Avg. Booking Value</p>
              <p className="text-2xl font-bold text-luxury-charcoal">R{overview.avgBookingValue || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-luxury-charcoal">R{overview.totalRevenue?.toLocaleString() || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-luxury-gold" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Pending Bookings</p>
              <p className="text-2xl font-bold text-luxury-charcoal">{overview.pendingBookings || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Listings */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-luxury-charcoal">Recent Bookings</h3>
          <Link href="/admin" className="text-sm text-luxury-gold hover:text-luxury-charcoal flex items-center gap-1">
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Pickup
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentBookings.length > 0 ? (
                recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">
                        {booking.customerName}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {booking.serviceType === 'transfer' ? 'Airport Transfer' : 
                       booking.serviceType === 'chauffeur_day' ? 'Chauffeur by Day' : 'Self-Drive'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {booking.pickupLocation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">
                      R{booking.totalPrice?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600 text-sm">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-luxury-gold text-luxury-charcoal rounded-lg hover:bg-luxury-gold/90 transition-colors text-sm font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    No recent bookings
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedBooking(null)} />
            
            <div className="relative bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-luxury-charcoal">Booking Details</h2>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Customer Info */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Customer Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{selectedBooking.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{selectedBooking.customerEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{selectedBooking.customerPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Passengers</p>
                      <p className="font-medium">{selectedBooking.passengers || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Service Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Service Type</p>
                      <p className="font-medium">
                        {selectedBooking.serviceType === 'transfer' ? 'Airport Transfer' : 
                         selectedBooking.serviceType === 'chauffeur_day' ? 'Chauffeur by Day' : 'Self-Drive'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Vehicle</p>
                      <p className="font-medium">{selectedBooking.vehicleType || 'Executive Sedan'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Pickup Location</p>
                      <p className="font-medium">{selectedBooking.pickupLocation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Dropoff Location</p>
                      <p className="font-medium">{selectedBooking.dropoffLocation || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium">{new Date(selectedBooking.pickupDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="font-medium">{selectedBooking.pickupTime}</p>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Pricing</h3>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price</span>
                      <span className="font-medium">R{selectedBooking.basePrice?.toLocaleString()}</span>
                    </div>
                    {selectedBooking.extraMileageCharge > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Extra Mileage</span>
                        <span className="font-medium">R{selectedBooking.extraMileageCharge?.toLocaleString()}</span>
                      </div>
                    )}
                    {selectedBooking.securityDeposit > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Security Deposit</span>
                        <span className="font-medium">R{selectedBooking.securityDeposit?.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-200 pt-2 flex justify-between">
                      <span className="font-semibold text-luxury-charcoal">Total</span>
                      <span className="font-bold text-luxury-gold text-lg">R{selectedBooking.totalPrice?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Payment Information</h3>
                  <div className="bg-luxury-gold/10 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="font-medium">{selectedBooking.paymentMethod || 'EFT'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        selectedBooking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                        selectedBooking.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedBooking.paymentStatus || 'pending'}
                      </span>
                    </div>
                    {selectedBooking.paymentReference && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Reference</span>
                        <span className="font-mono font-medium">{selectedBooking.paymentReference}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Booking Status */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Booking Status</h3>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      selectedBooking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      selectedBooking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      selectedBooking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedBooking.status}
                    </span>
                    <span className="text-sm text-gray-600">
                      Created: {new Date(selectedBooking.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
