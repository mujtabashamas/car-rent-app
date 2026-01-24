import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';
import { authenticateAdmin } from '@/lib/auth';

async function handler(req, res) {
  await connectDB();

  switch (req.method) {
    case 'GET':
      return getAdminListings(req, res);
    default:
      res.setHeader('Allow', ['GET']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getAdminListings(req, res) {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      search,
      sort = 'createdAt'
    } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { make: new RegExp(search, 'i') },
        { model: new RegExp(search, 'i') },
        { 'owner.name': new RegExp(search, 'i') }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'updatedAt') sortOption = { updatedAt: -1 };
    if (sort === 'price') sortOption = { pricePerDay: -1 };

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [listings, total] = await Promise.all([
      Listing.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Listing.countDocuments(query)
    ]);

    res.status(200).json({
      listings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Admin get listings error:', error);
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
}

export default authenticateAdmin(handler);
