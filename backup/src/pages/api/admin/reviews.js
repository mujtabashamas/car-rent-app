import connectDB from '@/lib/mongodb';
import Review from '@/models/Review';
import Listing from '@/models/Listing';
import { authenticateAdmin } from '@/lib/auth';

async function handler(req, res) {
  await connectDB();

  switch (req.method) {
    case 'GET':
      return getReviews(req, res);
    case 'DELETE':
      return deleteReview(req, res);
    default:
      res.setHeader('Allow', ['GET', 'DELETE']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function getReviews(req, res) {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      Review.find()
        .populate('listing', 'make model')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Review.countDocuments()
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
    console.error('Admin get reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
}

async function deleteReview(req, res) {
  try {
    const { reviewId } = req.body;

    const review = await Review.findByIdAndDelete(reviewId);

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // Update listing rating
    const remainingReviews = await Review.find({ listing: review.listing });
    
    if (remainingReviews.length > 0) {
      const avgRating = remainingReviews.reduce((acc, r) => acc + r.rating, 0) / remainingReviews.length;
      await Listing.findByIdAndUpdate(review.listing, {
        'rating.average': Math.round(avgRating * 10) / 10,
        'rating.count': remainingReviews.length
      });
    } else {
      await Listing.findByIdAndUpdate(review.listing, {
        'rating.average': 0,
        'rating.count': 0
      });
    }

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Admin delete review error:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
}

export default authenticateAdmin(handler);
