import { Router } from 'express';
import { z } from 'zod';

const Expense = z.object({
  id: z.string(),
  category: z.enum(['rent','transport','groceries','utilities','eatingOut','other']),
  amount: z.number().positive(),
  note: z.string().optional()
});
type ExpenseT = z.infer<typeof Expense>;

const db: Record<string, ExpenseT> = {};

export const router = Router();

router.get('/', (_req, res) => res.json(Object.values(db)));

router.post('/', (req, res) => {
  const parsed = Expense.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  if (db[parsed.data.id]) return res.status(409).json({ error: 'duplicate id' });
  db[parsed.data.id] = parsed.data;
  res.status(201).json(parsed.data);
});

router.put('/:id', (req, res) => {
  const id = req.params.id;
  if (!db[id]) return res.status(404).json({ error: 'not found' });
  const parsed = Expense.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  db[id] = { ...db[id], ...parsed.data, id };
  res.json(db[id]);
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  if (!db[id]) return res.status(404).json({ error: 'not found' });
  const deleted = db[id];
  delete db[id];
  res.json(deleted);
});
