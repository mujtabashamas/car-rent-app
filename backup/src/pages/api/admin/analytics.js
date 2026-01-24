import connectDB from '@/lib/mongodb';
import Listing from '@/models/Listing';
import Review from '@/models/Review';
import { authenticateAdmin } from '@/lib/auth';

async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  await connectDB();

  try {
    // Get counts by status
    const [
      totalListings,
      pendingListings,
      approvedListings,
      rejectedListings,
      draftListings,
      totalReviews,
      featuredListings
    ] = await Promise.all([
      Listing.countDocuments(),
      Listing.countDocuments({ status: 'pending' }),
      Listing.countDocuments({ status: 'approved' }),
      Listing.countDocuments({ status: 'rejected' }),
      Listing.countDocuments({ status: 'draft' }),
      Review.countDocuments(),
      Listing.countDocuments({ featured: true, status: 'approved' })
    ]);

    // Get listings by make for chart
    const listingsByMake = await Listing.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$make', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 }
    ]);

    // Get price distribution
    const priceRanges = await Listing.aggregate([
      { $match: { status: 'approved' } },
      {
        $bucket: {
          groupBy: '$pricePerDay',
          boundaries: [0, 200, 400, 600, 800, 1000, 2000, 5000],
          default: '5000+',
          output: { count: { $sum: 1 } }
        }
      }
    ]);

    // Get recent listings
    const recentListings = await Listing.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('make model status createdAt pricePerDay owner.name')
      .lean();

    // Get total views and bookings
    const stats = await Listing.aggregate([
      { $match: { status: 'approved' } },
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$views' },
          totalBookings: { $sum: '$bookings' },
          avgPrice: { $avg: '$pricePerDay' },
          avgRating: { $avg: '$rating.average' }
        }
      }
    ]);

    // Get listings created per month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const listingsPerMonth = await Listing.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.status(200).json({
      overview: {
        totalListings,
        pendingListings,
        approvedListings,
        rejectedListings,
        draftListings,
        totalReviews,
        featuredListings,
        totalViews: stats[0]?.totalViews || 0,
        totalBookings: stats[0]?.totalBookings || 0,
        avgPrice: Math.round(stats[0]?.avgPrice || 0),
        avgRating: Math.round((stats[0]?.avgRating || 0) * 10) / 10
      },
      charts: {
        listingsByMake: listingsByMake.map(item => ({
          name: item._id,
          value: item.count
        })),
        priceRanges: priceRanges.map(item => ({
          range: item._id === '5000+' ? '$5000+' : `$${item._id}-${item._id + 200}`,
          count: item.count
        })),
        listingsPerMonth: listingsPerMonth.map(item => ({
          month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
          count: item.count
        }))
      },
      recentListings
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
}

export default authenticateAdmin(handler);
