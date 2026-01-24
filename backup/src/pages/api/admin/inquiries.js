import connectDB from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';
import { authenticateAdmin } from '@/lib/auth';

async function handler(req, res) {
  await connectDB();

  switch (req.method) {
    case 'GET':
      return getInquiries(req, res);
    case 'PUT':
      return updateInquiry(req, res);
    case 'DELETE':
      return deleteInquiry(req, res);
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getInquiries(req, res) {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const [inquiries, total] = await Promise.all([
      Inquiry.find(query)
        .populate('listing', 'make model year pricePerDay images')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Inquiry.countDocuments(query)
    ]);

    // Count by status
    const statusCounts = await Inquiry.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      inquiries,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      },
      statusCounts: statusCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {})
    });
  } catch (error) {
    console.error('Admin get inquiries error:', error);
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
}

async function updateInquiry(req, res) {
  try {
    const { inquiryId, status, adminNotes } = req.body;

    const updates = {};
    if (status) {
      updates.status = status;
      if (status === 'read' && !updates.readAt) {
        updates.readAt = new Date();
      }
      if (status === 'responded') {
        updates.respondedAt = new Date();
      }
    }
    if (adminNotes !== undefined) {
      updates.adminNotes = adminNotes;
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      inquiryId,
      updates,
      { new: true }
    ).populate('listing', 'make model year');

    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }

    res.status(200).json({ inquiry, message: 'Inquiry updated successfully' });
  } catch (error) {
    console.error('Admin update inquiry error:', error);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
}

async function deleteInquiry(req, res) {
  try {
    const { inquiryId } = req.body;

    const inquiry = await Inquiry.findByIdAndDelete(inquiryId);

    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }

    res.status(200).json({ message: 'Inquiry deleted successfully' });
  } catch (error) {
    console.error('Admin delete inquiry error:', error);
    res.status(500).json({ error: 'Failed to delete inquiry' });
  }
}

export default authenticateAdmin(handler);
