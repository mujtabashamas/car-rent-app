import connectDB from '@/lib/mongodb';
import Review from '@/models/Review';
import Listing from '@/models/Listing';

export default async function handler(req, res) {
  await connectDB();
  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      return getReviews(req, res, id);
    case 'POST':
      return createReview(req, res, id);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getReviews(req, res, listingId) {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      Review.find({ listing: listingId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Review.countDocuments({ listing: listingId })
    ]);

    res.status(200).json({
      reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
}

async function createReview(req, res, listingId) {
  try {
    const { reviewerName, rating, title, comment, tripDate } = req.body;

    const review = new Review({
      listing: listingId,
      reviewerName,
      rating,
      title,
      comment,
      tripDate
    });

    await review.save();

    // Update listing rating
    const reviews = await Review.find({ listing: listingId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    await Listing.findByIdAndUpdate(listingId, {
      'rating.average': Math.round(avgRating * 10) / 10,
      'rating.count': reviews.length
    });

    res.status(201).json({ review, message: 'Review created successfully' });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
}
