import connectDB from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';

export default async function handler(req, res) {
  await connectDB();

  switch (req.method) {
    case 'POST':
      return createInquiry(req, res);
    default:
      res.setHeader('Allow', ['POST']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}

async function createInquiry(req, res) {
  try {
    const { listingId, name, email, phone, startDate, endDate, message } = req.body;

    if (!listingId || !name || !email) {
      return res.status(400).json({ error: 'Listing ID, name, and email are required' });
    }

    const inquiry = new Inquiry({
      listing: listingId,
      name,
      email,
      phone,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      message,
      status: 'new'
    });

    await inquiry.save();

    res.status(201).json({ 
      inquiry, 
      message: 'Inquiry submitted successfully! The owner will contact you soon.' 
    });
  } catch (error) {
    console.error('Create inquiry error:', error);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
}
