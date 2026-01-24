import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';
import { authenticateAdmin } from '@/lib/auth';

async function handler(req, res) {
  await connectDB();
  const { id } = req.query;

  switch (req.method) {
    case 'PUT':
      return updateListing(req, res, id);
    case 'DELETE':
      return deleteListing(req, res, id);
    default:
      res.setHeader('Allow', ['PUT', 'DELETE']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function updateListing(req, res, id) {
  try {
    const updates = req.body;
    updates.updatedAt = new Date();

    // If approving, set approvedAt
    if (updates.status === 'approved') {
      updates.approvedAt = new Date();
    }

    const listing = await Listing.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).lean();

    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    res.status(200).json({ listing, message: 'Listing updated successfully' });
  } catch (error) {
    console.error('Admin update listing error:', error);
    res.status(500).json({ error: 'Failed to update listing' });
  }
}

async function deleteListing(req, res, id) {
  try {
    const listing = await Listing.findByIdAndDelete(id);

    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    res.status(200).json({ message: 'Listing deleted successfully' });
  } catch (error) {
    console.error('Admin delete listing error:', error);
    res.status(500).json({ error: 'Failed to delete listing' });
  }
}

export default authenticateAdmin(handler);
