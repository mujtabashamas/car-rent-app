import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';

export default async function handler(req, res) {
  await connectDB();

  switch (req.method) {
    case 'GET':
      return getListings(req, res);
    case 'POST':
      return createListing(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getListings(req, res) {
  try {
    const {
      page = 1,
      limit = 12,
      make,
      minPrice,
      maxPrice,
      transmission,
      fuelType,
      seats,
      city,
      featured,
      status = 'approved',
      search,
      sort = 'createdAt'
    } = req.query;

    const query = { status };

    // Filters
    if (make) query.make = make;
    if (transmission) query.transmission = transmission;
    if (fuelType) query.fuelType = fuelType;
    if (seats) query.seats = { $gte: parseInt(seats) };
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (featured === 'true') query.featured = true;
    
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = parseInt(minPrice);
      if (maxPrice) query.pricePerDay.$lte = parseInt(maxPrice);
    }

    if (search) {
      query.$or = [
        { make: new RegExp(search, 'i') },
        { model: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') }
      ];
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price-asc') sortOption = { pricePerDay: 1 };
    if (sort === 'price-desc') sortOption = { pricePerDay: -1 };
    if (sort === 'rating') sortOption = { 'rating.average': -1 };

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
    console.error('Get listings error:', error);
    res.status(500).json({ error: 'Failed to fetch listings' });
  }
}

async function createListing(req, res) {
  try {
    const listingData = req.body;
    
    // Set default status to draft
    if (!listingData.status) {
      listingData.status = 'draft';
    }

    const listing = new Listing(listingData);
    await listing.save();

    res.status(201).json({ listing, message: 'Listing created successfully' });
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(500).json({ error: 'Failed to create listing' });
  }
}
