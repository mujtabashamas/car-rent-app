import { clearTokenCookie } from '@/lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  clearTokenCookie(res);
  res.status(200).json({ message: 'Logout successful' });
}
