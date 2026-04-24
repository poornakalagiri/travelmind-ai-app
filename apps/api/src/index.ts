import express from 'express';
import cors from 'cors';
import { Attraction, Destination, Itinerary } from '@travelmind/shared';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock Data
const MOCK_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    lat: 35.0116,
    lng: 135.7681,
    description: 'Former imperial capital of Japan, famous for its classical Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses.',
    budgetTiers: ['midrange', 'luxury'],
    seasons: ['Spring', 'Autumn'],
    tags: ['Culture', 'History', 'Nature'],
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    lat: 36.3932,
    lng: 25.4615,
    description: 'One of the Cyclades islands in the Aegean Sea, devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape.',
    budgetTiers: ['luxury'],
    seasons: ['Summer'],
    tags: ['Romance', 'Beaches', 'Views'],
    imageUrl: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2070&auto=format&fit=crop'
  }
];

// Routes
app.get('/api/destinations', (req, res) => {
  res.json(MOCK_DESTINATIONS);
});

// AI Streaming Generation Mock (SSE)
app.post('/api/itinerary/generate', (req, res) => {
  const { destination, days = 3 } = req.body;
  
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  let dayCount = 1;
  const interval = setInterval(() => {
    if (dayCount > days) {
      clearInterval(interval);
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
      return;
    }

    const mockDay = {
      dayNumber: dayCount,
      date: new Date(Date.now() + dayCount * 86400000).toISOString().split('T')[0],
      slots: [
        { time: '09:00 AM', activity: `Breakfast and Morning Tour in ${destination || 'the city'}`, location: { lat: 35.0, lng: 135.0 }, duration: '2h', cost: 20, notes: 'Start your day early.' },
        { time: '12:00 PM', activity: 'Local Cuisine Lunch', location: { lat: 35.01, lng: 135.01 }, duration: '1.5h', cost: 30, notes: 'Try the famous local dish.' },
        { time: '03:00 PM', activity: 'Sightseeing & Museum', location: { lat: 35.02, lng: 135.02 }, duration: '3h', cost: 40, notes: 'Book tickets in advance.' }
      ],
      accommodation: 'Central Hotel'
    };

    res.write(`data: ${JSON.stringify(mockDay)}\n\n`);
    dayCount++;
  }, 2000); // Send one day every 2 seconds to simulate AI generation
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
