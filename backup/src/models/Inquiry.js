import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  // Customer Info
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: String,
  // Rental Details
  startDate: Date,
  endDate: Date,
  message: String,
  // Status
  status: {
    type: String,
    enum: ['new', 'read', 'responded', 'closed'],
    default: 'new'
  },
  adminNotes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  readAt: Date,
  respondedAt: Date
});

InquirySchema.index({ listing: 1, createdAt: -1 });
InquirySchema.index({ status: 1 });

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
