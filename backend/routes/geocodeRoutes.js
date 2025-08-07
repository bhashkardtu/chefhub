
import express from 'express';
import fetch from 'node-fetch';
const router = express.Router();

// POST /api/geocode
router.post('/', async (req, res) => {
  const { address } = req.body;
  if (!address) {
    return res.status(400).json({ error: 'Address is required' });
  }
  const ORS_API_KEY = process.env.ORS_API_KEY;
  try {
    const orsRes = await fetch(`https://api.openrouteservice.org/geocode/search?api_key=${ORS_API_KEY}&text=${encodeURIComponent(address)}`);
    if (!orsRes.ok) {
      return res.status(orsRes.status).json({ error: 'Failed to fetch geocode data' });
    }
    const data = await orsRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

export default router;
