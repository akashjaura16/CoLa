import { Router } from 'express';

type Location = { id: string; name: string; currency: string; baseIndex: number };
const LOCATIONS: Location[] = [
  { id: 'mel', name: 'Melbourne', currency: 'AUD', baseIndex: 100 },
  { id: 'syd', name: 'Sydney', currency: 'AUD', baseIndex: 112 },
  { id: 'blr', name: 'Bengaluru', currency: 'INR', baseIndex: 52 },
  { id: 'lon', name: 'London', currency: 'GBP', baseIndex: 130 },
];

export const router = Router();

router.get('/', (_req, res) => res.json(LOCATIONS));

router.get('/:id', (req, res) => {
  const item = LOCATIONS.find(l => l.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Location not found' });
  res.json(item);
});
