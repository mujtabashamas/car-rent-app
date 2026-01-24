import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  await connectDB();
  const { id } = req.query;

  try {
    const listing = await Listing.findById(id).lean();
    
    if (!listing) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    // Find similar listings based on make or similar price range
    const priceRange = listing.pricePerDay * 0.3;
    
    const similar = await Listing.find({
      _id: { $ne: id },
      status: 'approved',
      $or: [
        { make: listing.make },
        {
          pricePerDay: {
            $gte: listing.pricePerDay - priceRange,
            $lte: listing.pricePerDay + priceRange
          }
        }
      ]
    })
    .limit(4)
    .lean();

    res.status(200).json({ listings: similar });
  } catch (error) {
    console.error('Get similar listings error:', error);
    res.status(500).json({ error: 'Failed to fetch similar listings' });
  }
}
