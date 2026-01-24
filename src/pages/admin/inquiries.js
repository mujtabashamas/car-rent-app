import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { 
  Mail, 
  Phone, 
  Calendar, 
  MessageSquare, 
  Check, 
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Clock
} from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [statusCounts, setStatusCounts] = useState({});
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  const fetchInquiries = async (page = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        ...(statusFilter !== 'all' && { status: statusFilter })
      });

      const res = await fetch(`/api/admin/inquiries?${params}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });

      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
        setStatusCounts(data.statusCounts || {});
      }
    } catch (error) {
      console.error('Failed to fetch inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateInquiryStatus = async (inquiryId, status) => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/inquiries', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ inquiryId, status })
      });

      if (res.ok) {
        fetchInquiries(pagination.page);
        if (selectedInquiry?._id === inquiryId) {
          setSelectedInquiry(prev => ({ ...prev, status }));
        }
      }
    } catch (error) {
      console.error('Failed to update inquiry:', error);
    }
  };

  const deleteInquiry = async (inquiryId) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;

    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/inquiries', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ inquiryId })
      });

      if (res.ok) {
        fetchInquiries(pagination.page);
        if (selectedInquiry?._id === inquiryId) {
          setSelectedInquiry(null);
        }
      }
    } catch (error) {
      console.error('Failed to delete inquiry:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'read': return 'bg-yellow-100 text-yellow-800';
      case 'responded': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-luxury-charcoal">Inquiries</h2>
        <p className="text-gray-600">Manage customer inquiries and rental requests</p>
      </div>

      {/* Status Filter Tabs */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 border border-gray-200">
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'new', label: 'New' },
            { value: 'read', label: 'Read' },
            { value: 'responded', label: 'Responded' },
            { value: 'closed', label: 'Closed' }
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 ${
                statusFilter === tab.value
                  ? 'bg-luxury-charcoal text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
              {tab.value !== 'all' && statusCounts[tab.value] > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  statusFilter === tab.value ? 'bg-white/20' : 'bg-gray-200'
                }`}>
                  {statusCounts[tab.value]}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
            {loading ? (
              <div className="p-6 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse flex gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/3" />
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : inquiries.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {inquiries.map((inquiry) => (
                  <div
                    key={inquiry._id}
                    onClick={() => {
                      setSelectedInquiry(inquiry);
                      if (inquiry.status === 'new') {
                        updateInquiryStatus(inquiry._id, 'read');
                      }
                    }}
                    className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedInquiry?._id === inquiry._id ? 'bg-luxury-gold/10' : ''
                    } ${inquiry.status === 'new' ? 'bg-blue-50/50' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-luxury-charcoal rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold">
                          {inquiry.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900 truncate">
                            {inquiry.name}
                          </h4>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(inquiry.status)}`}>
                            {inquiry.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {inquiry.listing?.make} {inquiry.listing?.model} {inquiry.listing?.year}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDate(inquiry.createdAt)}
                          </span>
                          {inquiry.startDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(inquiry.startDate)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No inquiries</h3>
                <p className="text-gray-600">No inquiries match your filter.</p>
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  {pagination.total} total inquiries
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => fetchInquiries(pagination.page - 1)}
                    disabled={pagination.page <= 1}
                    className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-100 text-gray-700"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => fetchInquiries(pagination.page + 1)}
                    disabled={pagination.page >= pagination.pages}
                    className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-100 text-gray-700"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {selectedInquiry ? (
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-28 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg text-luxury-charcoal">Inquiry Details</h3>
                <button
                  onClick={() => deleteInquiry(selectedInquiry._id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {/* Customer Info */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-600 mb-3">Customer</h4>
                <p className="font-semibold text-lg mb-2 text-gray-900">{selectedInquiry.name}</p>
                <div className="space-y-2 text-sm">
                  <a 
                    href={`mailto:${selectedInquiry.email}`}
                    className="flex items-center gap-2 text-gray-600 hover:text-luxury-gold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {selectedInquiry.email}
                  </a>
                  {selectedInquiry.phone && (
                    <a 
                      href={`tel:${selectedInquiry.phone}`}
                      className="flex items-center gap-2 text-gray-600 hover:text-luxury-gold transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {selectedInquiry.phone}
                    </a>
                  )}
                </div>
              </div>

              {/* Vehicle */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-600 mb-3">Vehicle</h4>
                <div className="flex items-center gap-3">
                  {selectedInquiry.listing?.images?.[0]?.url && (
                    <img 
                      src={selectedInquiry.listing.images[0].url}
                      alt=""
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedInquiry.listing?.make} {selectedInquiry.listing?.model}
                    </p>
                    <p className="text-sm text-gray-600">
                      ${selectedInquiry.listing?.pricePerDay}/day
                    </p>
                  </div>
                </div>
              </div>

              {/* Dates */}
              {(selectedInquiry.startDate || selectedInquiry.endDate) && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-600 mb-3">Rental Period</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span>
                      {formatDate(selectedInquiry.startDate)} - {formatDate(selectedInquiry.endDate)}
                    </span>
                  </div>
                </div>
              )}

              {/* Message */}
              {selectedInquiry.message && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-600 mb-3">Message</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    {selectedInquiry.message}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-600 mb-3">Update Status</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateInquiryStatus(selectedInquiry._id, 'responded')}
                    className="flex items-center justify-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Responded
                  </button>
                  <button
                    onClick={() => updateInquiryStatus(selectedInquiry._id, 'closed')}
                    className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Received: {new Date(selectedInquiry.createdAt).toLocaleString()}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm p-6 text-center border border-gray-200">
              <Eye className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Select an inquiry to view details</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
