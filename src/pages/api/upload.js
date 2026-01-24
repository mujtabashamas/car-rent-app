// Mock image upload API
// In production, replace with actual cloud storage (AWS S3, Cloudinary, etc.)

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  try {
    // For MVP, we'll use placeholder images
    // In production, you would handle file upload here
    const { filename } = req.body;

    // Generate a mock URL (in production, this would be the actual uploaded file URL)
    const placeholderImages = [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'
    ];

    const randomImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)];

    res.status(200).json({
      url: randomImage,
      filename: filename || 'uploaded-image.jpg',
      message: 'Image uploaded successfully (placeholder for MVP)'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
}
