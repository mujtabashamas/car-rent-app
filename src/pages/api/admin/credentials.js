// API endpoint to get admin credentials (for testing page)
// This reads from environment variables
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  // Return admin credentials from environment variables with defaults
  const adminCredentials = {
    email: process.env.ADMIN_EMAIL || 'admin@example.com',
    password: process.env.ADMIN_PASSWORD || 'REDACTED',
    name: process.env.ADMIN_NAME || 'Acme Concierge Admin'
  };

  res.status(200).json(adminCredentials);
}
