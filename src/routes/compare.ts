import { Router } from 'express';

const PRICES = {
  mel: { rent: 2200, transport: 180, groceries: 550, utilities: 220, eatingOut: 280 },
  syd: { rent: 2600, transport: 190, groceries: 560, utilities: 230, eatingOut: 320 },
  blr: { rent: 600, transport: 40, groceries: 180, utilities: 70, eatingOut: 90 },
  lon: { rent: 2900, transport: 220, groceries: 600, utilities: 260, eatingOut: 350 },
} as const;

function monthlyTotal(city: keyof typeof PRICES) {
  const c = PRICES[city];
  return c.rent + c.transport + c.groceries + c.utilities + c.eatingOut;
}

export const router = Router();

// GET /compare?from=mel&to=syd&income=5000
router.get('/', (req, res) => {
  const from = (req.query.from as string) || 'mel';
  const to = (req.query.to as string) || 'syd';
  const income = Number(req.query.income || 5000);

  if (!(from in PRICES) || !(to in PRICES)) {
    return res.status(400).json({ error: 'Invalid from/to city code' });
  }

  const fromTotal = monthlyTotal(from as keyof typeof PRICES);
  const toTotal = monthlyTotal(to as keyof typeof PRICES);
  const diff = toTotal - fromTotal;
  const affordabilityFrom = (income - fromTotal);
  const affordabilityTo = (income - toTotal);

  res.json({
    from, to,
    baskets: { from: PRICES[from as keyof typeof PRICES], to: PRICES[to as keyof typeof PRICES] },
    monthlyTotals: { from: fromTotal, to: toTotal, difference: diff },
    affordability: { inFromCity: affordabilityFrom, inToCity: affordabilityTo }
  });
});
