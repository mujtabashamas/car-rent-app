import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';

export default async function handler(req, res) {
  await connectDB();
  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      return getListing(req, res, id);
    case 'PUT':
      return updateListing(req, res, id);
    case 'DELETE':
      return deleteListing(req, res, id);
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getListing(req, res, id) {
  try {
    const listing = await Listing.findById(id).lean();
    
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    // Increment views
    await Listing.findByIdAndUpdate(id, { $inc: { views: 1 } });

    res.status(200).json({ listing });
  } catch (error) {
    console.error('Get listing error:', error);
    res.status(500).json({ error: 'Failed to fetch listing' });
  }
}

async function updateListing(req, res, id) {
  try {
    const updates = req.body;
    updates.updatedAt = new Date();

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
    console.error('Update listing error:', error);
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
    console.error('Delete listing error:', error);
    res.status(500).json({ error: 'Failed to delete listing' });
  }
}
