import express from 'express';
import { router as healthRouter } from './routes/health';
import { router as locationsRouter } from './routes/locations';
import { router as compareRouter } from './routes/compare';
import { router as expensesRouter } from './routes/expenses';

const app = express();
app.use(express.json());

app.use('/health', healthRouter);
app.use('/locations', locationsRouter);
app.use('/compare', compareRouter);
app.use('/expenses', expensesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CoLA API listening on port ${PORT}`);
});

export default app;
